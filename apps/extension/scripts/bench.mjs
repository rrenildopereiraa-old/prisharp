// The head-to-head: what Prisharp and Wappalyzer each find on a fixed set of
// sites, scored against verdicts checked by hand.
//
//   pnpm bench            visit every site in bench/sites.json with both, then score
//   pnpm bench --score    score again from bench/results.json, after editing verdicts
//
// Wappalyzer is only run and compared against, never copied: its fingerprints
// are not read, and the extension is downloaded from the Chrome Web Store into
// node_modules/.cache on each machine, never committed. The owner accepted its
// terms for this, and its tracking is turned off, so it sends nothing back.
//
// A finding both tools agree on counts as right unless a verdict says it's
// wrong. A finding only one tool made waits for a verdict in bench/verdicts.json:
// "right", "wrong", or "ignore" for something that isn't a technology in
// Prisharp's sense, such as HTTP/3, or a bidder seen only in a site's ad
// auction, through its bid requests and ID syncs. Until then it's listed as unchecked and
// left out of the score. Verdicts under "*" hold on every site.
//
// bench/aliases.json maps a Wappalyzer name to Prisharp's, where the two name
// the same technology differently: "Google Font API" is Google Fonts.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { unzipSync } from "fflate";
import { collect } from "../src/page/collect.js";
import { detect, probes } from "../src/engine/detect.js";
import { categories, technologies } from "../src/catalog/catalog.js";

const at = (path) => fileURLToPath(new URL(path, import.meta.url));
const json = (path) => JSON.parse(readFileSync(at(path), "utf8"));

const BENCH = "../bench/";
const CACHE = at("../node_modules/.cache/wappalyzer/");
// what each site loaded, kept on this machine to check verdicts against
const PAGES = at("../node_modules/.cache/bench/");
const WAPPALYZER = "gppongmhjkpfnbhagpmjfkannfbllamg";

/** A name both tools would write the same way: "Next.js" and "Nextjs" match. */
export const key = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "");

// Wappalyzer's latest build from the Chrome Web Store, unpacked once a day.
async function wappalyzer() {
	const day = 24 * 60 * 60 * 1000;
	if (existsSync(`${CACHE}manifest.json`) && Date.now() - fetched() < day)
		return CACHE;
	const response = await fetch(
		`https://clients2.google.com/service/update2/crx?response=redirect&prodversion=140.0&acceptformat=crx3&x=id%3D${WAPPALYZER}%26uc`,
	);
	if (!response.ok)
		throw new Error(`Wappalyzer download failed: ${response.status}`);
	const crx = new Uint8Array(await response.arrayBuffer());
	// a CRX3 is "Cr24", its version and the length of its header, then a zip
	const header = new DataView(crx.buffer).getUint32(8, true);
	const files = unzipSync(crx.subarray(12 + header));
	for (const [name, data] of Object.entries(files)) {
		if (name.endsWith("/")) continue;
		const path = `${CACHE}${name}`;
		mkdirSync(path.slice(0, path.lastIndexOf("/")), { recursive: true });
		writeFileSync(path, data);
	}
	writeFileSync(`${CACHE}.fetched`, JSON.stringify(Date.now()));
	return CACHE;
}

// when Wappalyzer was last downloaded
function fetched() {
	try {
		return JSON.parse(readFileSync(`${CACHE}.fetched`, "utf8"));
	} catch {
		return 0;
	}
}

const named = (found) =>
	found.map(({ name, version }) => (version ? { name, version } : { name }));

// Wappalyzer keeps working on a page after it loads: wait until its findings
// hold still for three seconds, or fifteen have gone by.
async function settle(read) {
	let last = "";
	let still = 0;
	let found = [];
	for (let second = 0; second < 15 && still < 3; second++) {
		await new Promise((resolve) => setTimeout(resolve, 1000));
		found = await read();
		const now = JSON.stringify(found);
		still = now === last ? still + 1 : 0;
		last = now;
	}
	return found;
}

async function run() {
	const { chromium } = await import("playwright");
	const extension = await wappalyzer();
	const context = await chromium.launchPersistentContext("", {
		channel: "chromium",
		headless: true,
		args: [
			`--disable-extensions-except=${extension}`,
			`--load-extension=${extension}`,
		],
	});
	const worker =
		context.serviceWorkers()[0] ??
		(await context.waitForEvent("serviceworker"));
	await worker.evaluate(() =>
		chrome.storage.local.set({
			tracking: false,
			termsAccepted: true,
			upgradeMessage: false,
		}),
	);
	const version = await worker.evaluate(
		() => chrome.runtime.getManifest().version,
	);

	const results = {
		wappalyzer: version,
		date: new Date().toISOString().slice(0, 10),
		sites: {},
	};
	for (const { url } of json(`${BENCH}sites.json`)) {
		const page = await context.newPage();
		try {
			await page.goto(url, { waitUntil: "load", timeout: 30_000 });
			const theirs = await settle(() =>
				worker.evaluate(async (address) => {
					const tab = (await chrome.tabs.query({})).find(
						(tab) => tab.url === address,
					);
					if (!tab) return [];
					// Driver is Wappalyzer's own, in its service worker's global scope
					// eslint-disable-next-line no-undef
					const found = await Driver.getDetectionsForTab(tab);
					return found
						.map(({ name, version }) => ({ name, version }))
						.sort((a, b) => a.name.localeCompare(b.name));
				}, page.url()),
			);
			const snapshot = await page.evaluate(collect, probes(technologies));
			const ours = detect(snapshot, technologies, categories);
			results.sites[url] = { prisharp: named(ours), wappalyzer: named(theirs) };
			const globals = await page.evaluate(() =>
				Object.getOwnPropertyNames(window),
			);
			mkdirSync(PAGES, { recursive: true });
			writeFileSync(
				`${PAGES}${new URL(url).hostname}.json`,
				JSON.stringify({
					url,
					globals,
					resources: snapshot.resources,
					headers: snapshot.headers,
					meta: snapshot.meta,
					html: snapshot.html,
					evidence: Object.fromEntries(
						ours.map(({ name, evidence }) => [
							name,
							evidence.map(({ kind, text }) => `${kind}: ${text}`),
						]),
					),
				}),
			);
			console.log(
				`${url}: Prisharp ${ours.length}, Wappalyzer ${theirs.length}`,
			);
		} catch (error) {
			results.sites[url] = { error: String(error.message).split("\n")[0] };
			console.log(`${url}: ${results.sites[url].error}`);
		}
		await page.close();
	}
	await context.close();
	writeFileSync(
		at(`${BENCH}results.json`),
		`${JSON.stringify(results, null, "\t")}\n`,
	);
}

/** Each site's findings, matched across the two tools and judged. */
export function judge(results, verdicts, aliases) {
	const rows = [];
	for (const [url, site] of Object.entries(results.sites)) {
		if (site.error) continue;
		const byKey = new Map();
		const add = (tool, { name, version }) => {
			const id = key(aliases[name] ?? name);
			const row = byKey.get(id) ?? { url, name: aliases[name] ?? name };
			row[tool] = version ?? true;
			byKey.set(id, row);
		};
		for (const found of site.prisharp) add("prisharp", found);
		for (const found of site.wappalyzer) add("wappalyzer", found);
		for (const row of byKey.values()) {
			// a verdict for this site, or one for every site under "*"
			const verdict = verdicts[url]?.[row.name] ?? verdicts["*"]?.[row.name];
			row.verdict =
				verdict ?? (row.prisharp && row.wappalyzer ? "right" : "unchecked");
			rows.push(row);
		}
	}
	return rows;
}

/** Right, wrong and missed for each tool, from judged rows. */
export function score(rows) {
	const tally = (tool) => {
		const counted = rows.filter(
			(row) => row.verdict === "right" || row.verdict === "wrong",
		);
		return {
			right: counted.filter((row) => row[tool] && row.verdict === "right")
				.length,
			wrong: counted.filter((row) => row[tool] && row.verdict === "wrong")
				.length,
			missed: counted.filter((row) => !row[tool] && row.verdict === "right")
				.length,
			versions: counted.filter(
				(row) => typeof row[tool] === "string" && row.verdict === "right",
			).length,
		};
	};
	return {
		prisharp: tally("prisharp"),
		wappalyzer: tally("wappalyzer"),
		unchecked: rows.filter((row) => row.verdict === "unchecked").length,
	};
}

// A Markdown table with its columns padded, as the formatter writes one.
function table(head, body) {
	const all = [head, ...body];
	const widths = head.map((_, column) =>
		Math.max(3, ...all.map((row) => row[column].length)),
	);
	const line = (row) =>
		`| ${row.map((cell, column) => cell.padEnd(widths[column])).join(" | ")} |`;
	return [
		line(head),
		`| ${widths.map((width) => "-".repeat(width)).join(" | ")} |`,
		...body.map(line),
	];
}

function report(results, rows) {
	const total = score(rows);
	const sites = Object.values(results.sites);
	const opened = sites.filter((site) => !site.error).length;
	const line = (name, { right, wrong, missed, versions }) =>
		[name, right, wrong, missed, versions].map(String);
	const lines = [
		"# Head-to-head",
		"",
		"What Prisharp and Wappalyzer each find on the sites in [`sites.json`](sites.json), checked by hand. Written by `pnpm bench`; see [`scripts/bench.mjs`](../scripts/bench.mjs) for how it's counted.",
		"",
		`Run on ${results.date}, Prisharp ${json("../manifest.json").version} against Wappalyzer ${results.wappalyzer}, on ${opened} of ${sites.length} sites${opened < sites.length ? " (the rest couldn't be opened)" : ""}.`,
		"",
		...table(
			["Tool", "Right", "Wrong", "Missed", "Right, with a version"],
			[line("Prisharp", total.prisharp), line("Wappalyzer", total.wappalyzer)],
		),
		"",
		"- **Right:** found, and really on the site.",
		"- **Wrong:** found, but not on the site: a false positive.",
		"- **Missed:** on the site, found by the other tool only.",
		"",
		`${total.unchecked} findings are still unchecked and left out of the score.`,
		"",
		"## By site",
		"",
	];
	for (const [url, site] of Object.entries(results.sites)) {
		lines.push(`### ${url}`, "");
		if (site.error) {
			lines.push(`Couldn't be opened: ${site.error}`, "");
			continue;
		}
		const mark = (value) =>
			value === undefined ? "" : value === true ? "✓" : value;
		lines.push(
			...table(
				["Technology", "Prisharp", "Wappalyzer", "Verdict"],
				rows
					.filter((row) => row.url === url)
					.map((row) => [
						row.name,
						mark(row.prisharp),
						mark(row.wappalyzer),
						row.verdict,
					]),
			),
		);
		lines.push("");
	}
	writeFileSync(at(`${BENCH}README.md`), lines.join("\n"));
	console.log(total);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	if (!process.argv.includes("--score")) await run();
	const results = json(`${BENCH}results.json`);
	report(
		results,
		judge(results, json(`${BENCH}verdicts.json`), json(`${BENCH}aliases.json`)),
	);
}
