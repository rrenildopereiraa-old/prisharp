// The crawl: a few thousand popular sites, visited once each, with what each
// page loaded saved on this machine, to find where a technology is used.
//
//   pnpm crawl                    visit every site in crawl/sites.json not yet saved
//   pnpm crawl --limit 100        only the first 100 sites of the list, to try it
//   pnpm crawl --retry            visit again the sites that didn't open last time
//   pnpm crawl --search <regex>   list the saved sites where the regex matches,
//                                 with the text around each match; give several
//                                 --search to look for each in one pass
//         --in <fields>           only in some fields, such as resources,scripts
//   pnpm crawl --report           run the catalog on every saved site, offline, and
//                                 write how many sites show each technology
//   pnpm crawl --report <id>      the sites that show one technology, with evidence
//
// The sites are the top of a Tranco list, a public ranking kept in the
// repository so every crawl visits the same ones. Each is visited once, as an
// ordinary browser would, and what it loaded goes to node_modules/.cache/crawl,
// never committed.
//
// A saved site keeps the raw page, not only what today's catalog asks for: its
// files, headers, the text of its scripts and stylesheets, its HTML, and the
// names of its globals, classes, attributes and element keys. So a technology
// added after the crawl is checked against every saved site without visiting
// any of them again.

import {
	existsSync,
	mkdirSync,
	readdirSync,
	readFileSync,
	writeFileSync,
} from "node:fs";
import { availableParallelism } from "node:os";
import { fileURLToPath } from "node:url";
import {
	isMainThread,
	parentPort,
	Worker,
	workerData,
} from "node:worker_threads";
import { gunzipSync, gzipSync } from "node:zlib";
import { collect } from "../src/page/collect.js";
import { detect, probes } from "../src/engine/detect.js";
import { categories, technologies } from "../src/catalog/catalog.js";

const at = (path) => fileURLToPath(new URL(path, import.meta.url));
const json = (path) => JSON.parse(readFileSync(at(path), "utf8"));

export const PAGES = at("../node_modules/.cache/crawl/");
const SITES = "../crawl/sites.json";
const REPORT = "../crawl/README.md";
const USER_AGENT =
	"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36";

// how much of a page is kept, so thousands of sites fit on one disk
const LIMIT = {
	file: 1_000_000,
	files: 8_000_000,
	html: 1_000_000,
	names: 10_000,
	nodes: 60_000,
};

const pathOf = (host) => `${PAGES}${host}.json.gz`;

export const save = (host, record) =>
	writeFileSync(pathOf(host), gzipSync(JSON.stringify(record)));

export const load = (host) =>
	JSON.parse(gunzipSync(readFileSync(pathOf(host))).toString("utf8"));

/** Every saved site's host, those that opened and those that didn't. */
export const saved = () =>
	existsSync(PAGES)
		? readdirSync(PAGES)
				.filter((name) => name.endsWith(".json.gz"))
				.map((name) => name.slice(0, -".json.gz".length))
				.sort()
		: [];

// Runs inside the page: the names a technology could leave, whatever it is.
// `builtins` are the globals of an empty page, left out. Each global is kept
// as a tree a few levels deep, so a path such as `Kameleoon.API.Core` can be
// read again offline; its values are kept when they're short.
function names({ builtins, limit }) {
	const skip = new Set(builtins);
	let budget = limit.nodes;
	const keysOf = (value) => {
		const keys = new Set();
		for (
			let object = value;
			object && object !== Object.prototype && object !== Function.prototype;
			object = Object.getPrototypeOf(object)
		) {
			try {
				for (const key of Object.getOwnPropertyNames(object)) keys.add(key);
			} catch {
				break;
			}
			if (keys.size > 100) break;
		}
		for (const key of ["length", "name", "prototype", "caller", "arguments"])
			keys.delete(key);
		return [...keys].slice(0, 100);
	};
	// A value as a leaf: short values themselves, an object or function as
	// `true` until it is opened. `true` says it is there, with no version.
	const leaf = (value) => {
		if (value === null || value === undefined) return null;
		if (typeof value === "string") return value.slice(0, 200);
		if (typeof value === "number" || typeof value === "boolean") return value;
		return true;
	};
	const openable = (value) =>
		(typeof value === "object" || typeof value === "function") &&
		value !== null &&
		value !== window &&
		!(value instanceof Node);
	// Level by level across every global, so a heavy one can't use up the
	// budget before the others get their first levels. An object reached
	// twice, as jQuery is as `$`, shares one tree.
	const globals = {};
	const trees = new Map();
	let level = [];
	for (const name of Object.getOwnPropertyNames(window)) {
		if (skip.has(name)) continue;
		let value;
		try {
			value = window[name];
		} catch {
			continue;
		}
		globals[name] = leaf(value);
		if (openable(value)) level.push({ value, holder: globals, key: name });
	}
	for (let depth = 1; depth < 4 && level.length && budget > 0; depth++) {
		const deeper = [];
		for (const { value, holder, key } of level) {
			if (trees.has(value)) {
				holder[key] = trees.get(value);
				continue;
			}
			if (budget <= 0) break;
			const node = {};
			trees.set(value, node);
			holder[key] = node;
			for (const name of keysOf(value)) {
				if (budget-- <= 0) break;
				let child;
				try {
					child = value[name];
				} catch {
					continue;
				}
				node[name] = leaf(child);
				if (openable(child))
					deeper.push({ value: child, holder: node, key: name });
			}
		}
		level = deeper;
	}
	// as plain data: a shared tree copied where it's used, a loop cut short
	let copies = limit.nodes * 2;
	const copy = (node, above) => {
		if (node === null || typeof node !== "object") return node;
		if (above.has(node) || copies-- <= 0) return true;
		above.add(node);
		const out = {};
		for (const [key, value] of Object.entries(node))
			out[key] = copy(value, above);
		above.delete(node);
		return out;
	};
	const plainGlobals = copy(globals, new Set());

	const elements = [...document.querySelectorAll("*")].slice(0, 5000);
	const classes = new Set();
	const attributes = new Set();
	const keys = new Set();
	for (const element of elements) {
		for (const name of element.classList ?? []) classes.add(name);
		for (const name of element.getAttributeNames?.() ?? [])
			attributes.add(name);
		for (const key of Object.keys(element)) keys.add(key);
	}
	const cap = (set) => [...set].slice(0, limit.names);
	return {
		globals: plainGlobals,
		classes: cap(classes),
		attributes: cap(attributes),
		keys: cap(keys),
		html: document.documentElement.outerHTML.slice(0, limit.html),
	};
}

async function visit(context, host, builtins) {
	const page = await context.newPage();
	// the text of every script and stylesheet, as the browser received it
	const files = [];
	let total = 0;
	page.on("response", async (response) => {
		const type = response.request().resourceType();
		if (type !== "script" && type !== "stylesheet") return;
		try {
			const text = (await response.text()).slice(0, LIMIT.file);
			if (total + text.length > LIMIT.files) return;
			total += text.length;
			files.push({ url: response.url(), type, text });
		} catch {}
	});
	const response = await page.goto(`https://${host}/`, {
		waitUntil: "load",
		timeout: 30_000,
	});
	// analytics and chat widgets come a few seconds after the page loads
	await page.waitForTimeout(3000);
	const snapshot = await page.evaluate(collect, probes(technologies));
	const raw = await page.evaluate(names, { builtins, limit: LIMIT });
	const found = detect(snapshot, technologies, categories);
	return {
		host,
		url: page.url(),
		status: response?.status() ?? 0,
		date: new Date().toISOString().slice(0, 10),
		// the page's own response, which a HEAD request may not get all of; the
		// collector's, as the extension reads them, come first
		headers: { ...response?.headers(), ...snapshot.headers },
		resources: snapshot.resources,
		meta: snapshot.meta,
		metas: snapshot.metas,
		css: snapshot.css,
		files,
		...raw,
		// what the catalog read at the time, for its deeper paths and values
		probed: { js: snapshot.js, dom: snapshot.dom, script: snapshot.script },
		found: found.map(({ id, name, version }) => ({ id, name, version })),
	};
}

async function crawl({ retry, limit }) {
	const { chromium } = await import("playwright");
	const sites = json(SITES).sites.slice(0, limit);
	mkdirSync(PAGES, { recursive: true });
	const done = new Set(saved());
	const todo = sites.filter((host) => {
		if (!done.has(host)) return true;
		return retry && load(host).error;
	});
	console.log(`${todo.length} of ${sites.length} sites to visit.`);

	const browser = await chromium.launch();
	const blank = await browser.newPage();
	const builtins = await blank.evaluate(() =>
		Object.getOwnPropertyNames(window),
	);
	await blank.close();

	let next = 0;
	let opened = 0;
	const worker = async () => {
		while (next < todo.length) {
			const index = next++;
			const host = todo[index];
			const context = await browser.newContext({
				userAgent: USER_AGENT,
				viewport: { width: 1280, height: 800 },
				ignoreHTTPSErrors: true,
			});
			try {
				const record = await Promise.race([
					visit(context, host, builtins),
					new Promise((_, reject) =>
						setTimeout(() => reject(new Error("took over 60 seconds")), 60_000),
					),
				]);
				save(host, record);
				opened++;
			} catch (error) {
				const message = String(error.message).split("\n")[0];
				save(host, { host, error: message, date: new Date().toISOString() });
			}
			await context.close().catch(() => {});
			if ((index + 1) % 50 === 0)
				console.log(
					`${index + 1} of ${todo.length} visited, ${opened} opened.`,
				);
		}
	};
	await Promise.all(Array.from({ length: 8 }, worker));
	await browser.close();
	console.log(`Done: ${opened} of ${todo.length} opened.`);
}

/** The fields of a saved site a search looks in, each as lines of text. */
export function fields(record, only) {
	const all = {
		resources: () => record.resources ?? [],
		headers: () =>
			Object.entries(record.headers ?? {}).map(
				([name, value]) => `${name}: ${value}`,
			),
		meta: () =>
			Object.entries(record.meta ?? {}).map(
				([name, value]) => `${name}: ${value}`,
			),
		globals: () => paths(record.globals ?? {}),
		classes: () => record.classes ?? [],
		attributes: () => record.attributes ?? [],
		keys: () => record.keys ?? [],
		html: () => [record.html ?? ""],
		css: () => [record.css ?? ""],
		scripts: () =>
			(record.files ?? []).map(({ url, text }) => `${url}\n${text}`),
	};
	return Object.fromEntries(
		Object.entries(all)
			.filter(([field]) => !only || only.includes(field))
			.map(([field, lines]) => [field, lines()]),
	);
}

// a global tree as one line per path, `Kameleoon.API.Core`, with its value
function paths(tree) {
	const lines = [];
	const stack = [[tree, ""]];
	while (stack.length) {
		const [node, prefix] = stack.pop();
		for (const [key, value] of Object.entries(node)) {
			const path = prefix ? `${prefix}.${key}` : key;
			if (value && typeof value === "object") {
				lines.push(path);
				stack.push([value, path]);
			} else if (typeof value === "string" || typeof value === "number") {
				lines.push(`${path} = ${value}`);
			} else {
				lines.push(path);
			}
		}
	}
	return lines;
}

/** Where a regex matches in a saved site: each field, and the text around it. */
export function search(record, regex, only) {
	const hits = [];
	for (const [field, lines] of Object.entries(fields(record, only))) {
		for (const line of lines) {
			const match = regex.exec(line);
			if (!match) continue;
			const start = Math.max(0, match.index - 40);
			hits.push({
				field,
				text: line
					.slice(start, match.index + match[0].length + 40)
					.replace(/\s+/g, " "),
			});
			// one hit per field is enough to tell where to look
			break;
		}
	}
	return hits;
}

// what `collect` reads for a value: a version when it is one, else `true`
const plain = (value) => {
	if (typeof value === "string" || typeof value === "number")
		return String(value);
	if (value && typeof value === "object") {
		const first = Object.values(value).find(
			(item) => typeof item === "string" || typeof item === "number",
		);
		// an array kept as a tree has its items under "0", "1"
		if ("0" in value && first !== undefined) return String(first);
	}
	return true;
};

const read = (tree, path) => {
	let value = tree;
	for (const key of path.split(".")) {
		if (value === null || typeof value !== "object" || !(key in value))
			return undefined;
		value = value[key];
	}
	return value;
};

/**
 * A snapshot of a saved site, as `collect` would have read it with today's
 * probes. `dom` answers the selectors, from the saved HTML.
 */
export function rebuild(record, wanted, dom = {}) {
	const globals = record.globals ?? {};
	const js = {};
	for (const path of wanted.js) {
		const value = record.probed?.js?.[path] ?? read(globals, path);
		if (value === undefined || value === null || value === false) continue;
		js[path] = record.probed?.js?.[path] ?? plain(value);
	}
	const names = Object.keys(globals);
	const keys = record.keys ?? [];
	const attributes = record.attributes ?? [];
	const classes = new Set(record.classes ?? []);
	const script = { ...record.probed?.script };
	for (const { source, flags } of wanted.script) {
		if (`${source}/${flags}` in script) continue;
		const regex = new RegExp(source, flags);
		for (const { type, text } of record.files ?? []) {
			if (type !== "script") continue;
			const match = regex.exec(text);
			if (!match) continue;
			script[`${source}/${flags}`] = match[1] ?? true;
			break;
		}
	}
	return {
		url: record.url,
		js,
		jsPrefix: wanted.jsPrefix.filter((prefix) =>
			names.some((name) => name.startsWith(prefix)),
		),
		dom: { ...dom, ...record.probed?.dom },
		domKey: [
			...wanted.domKey.filter((prefix) =>
				keys.some((key) => key.startsWith(prefix)),
			),
			...wanted.domKeyExact.filter((key) => keys.includes(key)),
		],
		attrPrefix: wanted.attrPrefix.filter((prefix) =>
			attributes.some((name) => name.startsWith(prefix)),
		),
		classes: wanted.classes.filter((name) => classes.has(name)),
		resources: record.resources ?? [],
		meta: record.meta ?? {},
		metas: record.metas ?? {},
		headers: record.headers ?? {},
		html: record.html ?? "",
		css: record.css ?? "",
		where: {},
		script,
		file: [],
	};
}

// A saved page's own Content-Security-Policy would lock the page it's read
// back in, for every site after it.
export const unlocked = (html) =>
	html.replace(/<meta[^>]+http-equiv=["']?content-security-policy[^>]*>/gi, "");

/**
 * The selectors, answered on a saved page's HTML in a browser page that runs
 * no script and loads nothing. Pass the same `reader` from site to site.
 */
export async function selectors(reader, html, wanted) {
	const read = async (page) => {
		await page.setContent(unlocked(html), {
			waitUntil: "domcontentloaded",
			timeout: 10_000,
		});
		return page.evaluate((list) => {
			const dom = {};
			for (const { selector, attr, prop } of list) {
				let element;
				try {
					element = document.querySelector(selector);
				} catch {}
				if (!element) continue;
				const value = attr ? element.getAttribute(attr) : true;
				dom[`${selector}|${attr ?? prop ?? ""}`] = value ?? true;
			}
			return dom;
		}, wanted.dom);
	};
	// a page that hangs or is left unusable is swapped for a new one, without
	// waiting on the old one to close
	const within = (page) =>
		Promise.race([
			read(page),
			new Promise((_, reject) =>
				setTimeout(() => reject(new Error("took over 15 seconds")), 15_000),
			),
		]);
	try {
		return await within(reader.page);
	} catch {
		reader.page.close().catch(() => {});
		reader.page = await reader.context.newPage();
		return within(reader.page).catch(() => ({}));
	}
}

/**
 * A browser page to read saved pages in, offline. The network is turned off
 * rather than each request stopped with a route: a page swapped out while a
 * stopped request is still pending makes Playwright throw outside any catch.
 */
export async function reader(chromium) {
	const browser = await chromium.launch();
	const context = await browser.newContext({
		javaScriptEnabled: false,
		offline: true,
	});
	return { browser, context, page: await context.newPage() };
}

async function report(id) {
	const { chromium } = await import("playwright");
	const wanted = probes(technologies);
	const offline = await reader(chromium);
	const counts = new Map(technologies.map((tech) => [tech.id, []]));
	const hosts = saved();
	let opened = 0;
	for (const [index, host] of hosts.entries()) {
		if (!id && (index + 1) % 500 === 0)
			console.log(`${index + 1} of ${hosts.length} read.`);
		const record = load(host);
		if (record.error) continue;
		opened++;
		const dom = await selectors(offline, record.html ?? "", wanted);
		const found = detect(
			rebuild(record, wanted, dom),
			technologies,
			categories,
		);
		for (const tech of found) {
			counts.get(tech.id)?.push(host);
			if (tech.id === id)
				console.log(
					`${host}${tech.version ? ` (${tech.version})` : ""}: ${tech.evidence
						.map(({ kind, text }) => `${kind}: ${text}`)
						.join("; ")}`,
				);
		}
	}
	await offline.browser.close();
	if (id) {
		console.log(`${counts.get(id)?.length ?? 0} of ${opened} sites.`);
		return;
	}
	const { list, url } = json(SITES);
	const rows = technologies
		.map((tech) => ({ tech, sites: counts.get(tech.id) }))
		.sort(
			(a, b) =>
				b.sites.length - a.sites.length ||
				a.tech.name.localeCompare(b.tech.name),
		);
	const lines = [
		"# Crawl",
		"",
		`How many of the sites in [\`sites.json\`](sites.json), the top ${json(SITES).sites.length} of Tranco list [${list}](${url}), show each technology. Written by \`pnpm crawl --report\` from the pages \`pnpm crawl\` saved; see [\`scripts/crawl.mjs\`](../scripts/crawl.mjs).`,
		"",
		`${opened} of ${hosts.length} sites opened. Many of the top sites are servers with no page of their own, such as CDNs and APIs. Only counts are written here; \`pnpm crawl --report <id>\` lists the sites that show one technology.`,
		"",
		`${rows.filter((row) => row.sites.length === 0).length} of ${technologies.length} technologies show on none of them.`,
		"",
		"| Technology | Category | Sites |",
		"| --- | --- | --- |",
		...rows
			.filter((row) => row.sites.length > 0)
			.map(
				({ tech, sites }) =>
					`| ${tech.name} | ${tech.category} | ${sites.length} |`,
			),
		"",
	];
	writeFileSync(at(REPORT), lines.join("\n"));
	console.log(`Wrote ${REPORT.slice(3)}: ${opened} sites.`);
}

// One share of the saved sites, searched for each regex: what a worker does.
function share(hosts, sources, only) {
	const regexes = sources.map((source) => new RegExp(source, "i"));
	const found = [];
	let opened = 0;
	for (const host of hosts) {
		const record = load(host);
		if (record.error) continue;
		opened++;
		for (const [index, regex] of regexes.entries()) {
			const hits = search(record, regex, only);
			if (hits.length) found.push({ host, index, hits });
		}
	}
	return { found, opened };
}

// Each regex in one pass over the saved sites, as reading them is the slow
// part, shared out across the machine's cores.
async function find(sources, only) {
	const hosts = saved();
	const workers = Math.max(1, availableParallelism());
	const shares = await Promise.all(
		Array.from(
			{ length: workers },
			(_, worker) =>
				new Promise((resolve, reject) => {
					const thread = new Worker(new URL(import.meta.url), {
						workerData: {
							hosts: hosts.filter((_, index) => index % workers === worker),
							sources,
							only,
						},
					});
					thread.once("message", resolve);
					thread.once("error", reject);
				}),
		),
	);
	const found = shares
		.flatMap((one) => one.found)
		.sort((a, b) => a.host.localeCompare(b.host) || a.index - b.index);
	const opened = shares.reduce((total, one) => total + one.opened, 0);
	for (const { host, index, hits } of found) {
		console.log(sources.length > 1 ? `${host} (${sources[index]})` : host);
		for (const { field, text } of hits) console.log(`  ${field}: ${text}`);
	}
	for (const [index, source] of sources.entries())
		console.log(
			`${sources.length > 1 ? `${source}: ` : ""}${found.filter((one) => one.index === index).length} of ${opened} sites.`,
		);
}

if (!isMainThread) {
	const { hosts, sources, only } = workerData;
	parentPort.postMessage(share(hosts, sources, only));
}

// run as a command, not as a search's worker or from a test
if (isMainThread && process.argv[1] === fileURLToPath(import.meta.url)) {
	const args = process.argv.slice(2);
	const option = (name) => {
		const index = args.indexOf(name);
		return index === -1 ? undefined : (args[index + 1] ?? "");
	};
	if (args.includes("--search")) {
		const sources = args.flatMap((arg, index) =>
			arg === "--search" ? [args[index + 1]] : [],
		);
		await find(sources, option("--in")?.split(","));
	} else if (args.includes("--report")) {
		const id = option("--report");
		await report(id && !id.startsWith("--") ? id : undefined);
	} else {
		await crawl({
			retry: args.includes("--retry"),
			limit: Number(option("--limit")) || undefined,
		});
	}
}
