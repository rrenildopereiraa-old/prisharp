// Runs inside the page, in the page's own JavaScript world, when the popup opens,
// and on each page load once the count on the toolbar icon is turned on.
// `chrome.scripting` serializes this function, so it cannot use anything
// from outside its body. It reads what the probes ask for and returns plain
// data; matching happens back in the popup or the background.
//
// Beside each match it also keeps where it came from, under `where`: the
// file, a few characters around the match, and, for one on an element, how
// many elements carry it and a path to find each again, for "Show on page".

export async function collect(probes) {
	const timeout = 2500;
	const textLimit = 400_000;
	// all the stylesheets' text together: a site split into dozens of small
	// chunks still fits, and one with a few huge ones stops here
	const cssLimit = 3_000_000;

	// The page's scripts share this world, and some put a property of their
	// own on an element under a DOM name, as GoodRx does with
	// `getAttributeNames` and `tagName`. Elements are read through the
	// prototypes instead, and a read that still fails counts as nothing, so
	// one odd element cannot stop the rest.
	const methods = {};
	for (const name of ["getAttributeNames", "getAttribute", "getClientRects"]) {
		methods[name] = Object.getOwnPropertyDescriptor(
			Element.prototype,
			name,
		).value;
	}
	const call = (element, name, ...args) => {
		try {
			return methods[name].call(element, ...args);
		} catch {
			return undefined;
		}
	};
	// a property, through the getter on the prototype that defines it
	const field = (element, name, proto = Element.prototype) => {
		try {
			return Reflect.get(proto, name, element);
		} catch {
			return undefined;
		}
	};

	const read = (from, path) => {
		let value = from;
		for (const key of path.split(".")) {
			if (value == null) return undefined;
			try {
				value = value[key];
			} catch {
				return undefined;
			}
		}
		return value;
	};

	// A version, when the value is one; `true` when it only exists.
	const plain = (value) => {
		if (typeof value === "string" || typeof value === "number") {
			return String(value);
		}
		if (Array.isArray(value) || value instanceof Set) {
			const first = [...value].find(
				(item) => typeof item === "string" || typeof item === "number",
			);
			return first === undefined ? true : String(first);
		}
		return true;
	};

	const fetchText = async (url, limit = textLimit) => {
		try {
			const response = await fetch(url, {
				cache: "force-cache",
				credentials: "same-origin",
				signal: AbortSignal.timeout(timeout),
			});
			if (!response.ok) return "";
			return (await response.text()).slice(0, limit);
		} catch {
			return "";
		}
	};

	// A short line of text around a match, the match apart from its context.
	const flat = (text) => String(text).replace(/\s+/g, " ");
	const around = (text, index, length) => {
		const start = Math.max(0, index - 24);
		return {
			before: flat(text.slice(start, index)).trimStart(),
			match: flat(text.slice(index, index + Math.min(length, 80))),
			after: flat(text.slice(index + length, index + length + 40)).trimEnd(),
		};
	};
	// An element's opening tag, which is what a browser's inspector shows.
	const tag = (element) =>
		`<${field(element, "localName")}${[...(field(element, "attributes") ?? [])]
			.map(({ name, value }) => ` ${name}="${value.slice(0, 80)}"`)
			.join("")}>`;
	// The tag, with `needle` picked out of it; the tag alone without one.
	const quote = (element, needle) => {
		const text = tag(element);
		const index = needle ? text.indexOf(needle) : -1;
		if (index === -1) return { before: "", match: flat(text).slice(0, 80) };
		// an attribute's name stands for its whole `name="value"`
		const rest = text.slice(index + needle.length);
		const close = rest.startsWith('="') ? rest.indexOf('"', 2) : -1;
		const length = needle.length + (close === -1 ? 0 : close + 1);
		return around(text, index, length);
	};
	// A path that finds the element again from the extension's own world,
	// where the page's variables, and so its objects, cannot be seen.
	const path = (element) => {
		const parts = [];
		for (let node = element; node && node !== document.documentElement;) {
			const parent = field(node, "parentElement", Node.prototype);
			if (!parent) return null;
			const siblings = [...(field(parent, "children") ?? [])];
			parts.unshift(`:nth-child(${siblings.indexOf(node) + 1})`);
			node = parent;
		}
		return ["html", ...parts].join(" > ");
	};
	// Up to twenty of the elements a match is on, those the reader can see.
	const shown = (elements) => {
		const paths = [];
		for (const element of elements) {
			if (paths.length === 20) break;
			if (!call(element, "getClientRects")?.length) continue;
			const found = path(element);
			if (found) paths.push(found);
		}
		return paths;
	};
	const on = (elements, needle) => ({
		count: elements.length,
		elements: shown(elements),
		...quote(elements[0], needle),
	});
	// What part of a selector to pick out of the tag it found.
	const needleOf = (selector) => {
		const attribute = /\[\s*([\w:-]+)/.exec(selector);
		if (attribute) return attribute[1];
		const id = /#([\w-]+)/.exec(selector);
		if (id) return `id="${id[1]}"`;
		const name = /\.([\w-]+)/.exec(selector);
		return name ? name[1] : null;
	};

	const where = {
		jsPrefix: {},
		dom: {},
		domKey: {},
		attrPrefix: {},
		classes: {},
		script: {},
		file: {},
	};

	const js = {};
	for (const path of probes.js) {
		const value = read(window, path);
		if (value != null && value !== false) js[path] = plain(value);
	}

	const globals = Object.getOwnPropertyNames(window);
	const jsPrefix = [];
	for (const prefix of probes.jsPrefix) {
		const name = globals.find((global) => global.startsWith(prefix));
		if (name === undefined) continue;
		jsPrefix.push(prefix);
		where.jsPrefix[prefix] = name;
	}

	const dom = {};
	for (const { selector, attr, prop } of probes.dom) {
		let matches = [];
		try {
			matches = [...document.querySelectorAll(selector)];
		} catch {}
		const element = matches[0];
		if (!element) continue;
		const value = attr
			? call(element, "getAttribute", attr)
			: prop
				? read(element, prop)
				: true;
		const key = `${selector}|${attr ?? prop ?? ""}`;
		dom[key] = plain(value ?? true);
		where.dom[key] = on(matches, attr ?? needleOf(selector));
	}

	const elements = [...document.querySelectorAll("*")].slice(0, 3000);

	const domKey = [];
	const wantedKeys = new Set(probes.domKey);
	// keys too short to be a prefix, which only count whole
	const exactKeys = new Set(probes.domKeyExact);
	// the elements each key is on, and its whole name
	const keyed = new Map();
	for (const element of elements) {
		for (const key of Object.keys(element)) {
			if (exactKeys.has(key)) {
				if (!keyed.has(key)) keyed.set(key, { name: key, elements: [] });
				keyed.get(key).elements.push(element);
			}
			for (const prefix of wantedKeys) {
				if (key.startsWith(prefix)) {
					if (!keyed.has(prefix))
						keyed.set(prefix, { name: key, elements: [] });
					const { elements: carrying } = keyed.get(prefix);
					if (carrying.at(-1) !== element) carrying.push(element);
				}
			}
		}
	}
	for (const [key, { name, elements: carrying }] of keyed) {
		domKey.push(key);
		const { before, match, after } = quote(carrying[0]);
		where.domKey[key] = {
			count: carrying.length,
			elements: shown(carrying),
			before: "",
			match: name,
			after: ` on ${before}${match}${after}`.slice(0, 80),
		};
	}

	// Attribute names a library writes, some of them built at runtime.
	const attrPrefix = new Map();
	for (const element of elements) {
		for (const name of call(element, "getAttributeNames") ?? []) {
			for (const prefix of probes.attrPrefix) {
				if (!name.startsWith(prefix)) continue;
				if (!attrPrefix.has(prefix))
					attrPrefix.set(prefix, { name, elements: [] });
				const { elements: carrying } = attrPrefix.get(prefix);
				if (carrying.at(-1) !== element) carrying.push(element);
			}
		}
	}
	for (const [prefix, { name, elements: carrying }] of attrPrefix) {
		where.attrPrefix[prefix] = on(carrying, name);
	}

	const wantedClasses = new Set(probes.classes);
	const classes = new Map();
	for (const element of elements) {
		for (const name of field(element, "classList") ?? []) {
			if (!wantedClasses.has(name)) continue;
			if (!classes.has(name)) classes.set(name, []);
			classes.get(name).push(element);
		}
	}
	for (const [name, carrying] of classes) {
		where.classes[name] = on(carrying, name);
	}

	const resources = new Set();
	// A hint to connect early, such as <link rel="preconnect">, names a server
	// the page may never load from, so it isn't counted as one of its files.
	for (const element of document.querySelectorAll(
		'script[src], link[href]:not([rel~="preconnect" i], [rel~="dns-prefetch" i])',
	)) {
		resources.add(element.src || element.href);
	}
	// A heavy page loads thousands of files, and analytics come late: read
	// them all, since a URL is short
	for (const entry of performance.getEntriesByType("resource").slice(0, 5000)) {
		resources.add(entry.name);
	}

	const meta = {};
	// every value of a name that appears more than once, as a page built
	// with Starlight has a generator tag for Astro and one for Starlight
	const metas = {};
	for (const element of document.querySelectorAll(
		"meta[name], meta[property]",
	)) {
		const name = (
			call(element, "getAttribute", "name") ??
			call(element, "getAttribute", "property") ??
			""
		).toLowerCase();
		const content = call(element, "getAttribute", "content") ?? "";
		meta[name] ??= content;
		(metas[name] ??= []).push(content);
	}
	for (const name of Object.keys(metas)) {
		if (metas[name].length < 2) delete metas[name];
	}

	const headers = {};
	const headersRequest = fetch(location.href, {
		method: "HEAD",
		cache: "force-cache",
		credentials: "same-origin",
		signal: AbortSignal.timeout(timeout),
	})
		.then((response) => {
			for (const [name, value] of response.headers) headers[name] = value;
		})
		.catch(() => {});

	// Comments such as `/*! tailwindcss v4 */` never reach the CSSOM, so read
	// the stylesheets as text. Sites that split their CSS into many chunks,
	// such as Notion with 46, can keep a library's in any of them.
	const stylesheets = [...document.querySelectorAll('link[rel~="stylesheet"]')]
		.map((link) => link.href)
		.filter((href, index, all) => href && all.indexOf(href) === index)
		.slice(0, 80);
	const inlineStyles = [...document.querySelectorAll("style")]
		.map((style) => style.textContent)
		.join("\n");

	// Every script the page loaded: the entry carries the bundler's runtime,
	// and a library can sit in any chunk. The browser has them cached.
	const scripts = [
		...[...document.querySelectorAll('script[type="module"][src]')].map(
			(script) => script.src,
		),
		...[...document.querySelectorAll("script[src]")].map(
			(script) => script.src,
		),
		...[...document.querySelectorAll('link[rel="modulepreload"]')].map(
			(link) => link.href,
		),
		...performance
			.getEntriesByType("resource")
			.filter(
				(entry) =>
					entry.initiatorType === "script" || /\.m?js(\?|$)/.test(entry.name),
			)
			.map((entry) => entry.name),
	]
		.filter((src, index, all) => src && all.indexOf(src) === index)
		// v0.app loads 106; a library bundled late can sit in any of them
		.slice(0, 120);

	const [texts, sources] = await Promise.all([
		Promise.all(stylesheets.map((href) => fetchText(href))),
		Promise.all(scripts.map((src) => fetchText(src, 2_000_000))),
		headersRequest,
	]);

	// in the page's order, until the stylesheets' share is used up
	let room = cssLimit;
	const css = texts.map((text) => {
		const kept = text.slice(0, room);
		room -= kept.length;
		return kept;
	});

	// Scripts are matched here, so megabytes of code never leave the page.
	const script = {};
	for (const { source, flags } of probes.script) {
		const regex = new RegExp(source, flags);
		for (const [index, text] of sources.entries()) {
			const match = regex.exec(text);
			if (!match) continue;
			const key = `${source}/${flags}`;
			script[key] = match[1] ?? true;
			where.script[key] = {
				from: scripts[index],
				...around(text, match.index, match[0].length),
			};
			break;
		}
	}

	// A dev server hands out the project's config files from its root. Only
	// there: a deployed site never serves them, so it is not asked.
	const file = [];
	const local =
		/^(localhost|127\.|\[::1\]|10\.|192\.168\.)|\.(local|localhost)$/.test(
			location.hostname,
		);
	if (local) {
		await Promise.all(
			probes.file.map(async ({ path, source, flags }) => {
				try {
					const response = await fetch(new URL(path, location.origin), {
						signal: AbortSignal.timeout(timeout),
					});
					// a missing file comes back as the app's own page
					const type = response.headers.get("content-type") ?? "";
					if (!response.ok || type.includes("html")) return;
					const text = (await response.text()).slice(0, 50_000);
					const match = new RegExp(source, flags).exec(text);
					if (!match) return;
					file.push(path);
					where.file[path] = {
						from: response.url,
						...around(text, match.index, match[0].length),
					};
				} catch {}
			}),
		);
	}

	return {
		url: location.href,
		js,
		jsPrefix,
		dom,
		domKey,
		attrPrefix: [...attrPrefix.keys()],
		classes: [...classes.keys()],
		resources: [...resources],
		meta,
		metas,
		headers,
		html: document.documentElement.outerHTML.slice(0, textLimit * 2),
		css: [inlineStyles.slice(0, textLimit), ...css].join("\n"),
		// where each stylesheet starts in `css`, to tell which one matched
		cssFiles: css.reduce(
			(files, text, index) => {
				const last = files.at(-1);
				const start = last.start + last.length + 1;
				return [
					...files,
					{ from: stylesheets[index], start, length: text.length },
				];
			},
			[
				{
					from: location.href,
					start: 0,
					length: inlineStyles.slice(0, textLimit).length,
				},
			],
		),
		where,
		script,
		file,
	};
}

// What a site offers beside its technologies, read when the popup opens and
// its section is on: link previews, feeds, a manifest, a service worker,
// structured data and icons, from the page itself, then robots.txt and
// sitemap.xml, one request each to the site's own address. The count on the
// toolbar icon never runs this. Like `collect`, it is serialized, so it uses
// nothing from outside its body, and it returns plain data; `offers.js`
// works out what it means.
export async function offers() {
	const timeout = 2500;
	const flat = (text) =>
		String(text ?? "")
			.replace(/\s+/g, " ")
			.trim();
	const get = (element, name) => {
		try {
			return Element.prototype.getAttribute.call(element, name);
		} catch {
			return null;
		}
	};
	// An element's opening tag, as the evidence shows it.
	const tag = (element) => {
		let attributes = [];
		try {
			attributes = [...element.attributes];
		} catch {}
		return `<${element.localName}${attributes
			.map(({ name, value }) => ` ${name}="${flat(value).slice(0, 120)}"`)
			.join("")}>`;
	};
	const absolute = (href) => {
		try {
			return new URL(href, document.baseURI).href;
		} catch {
			return href;
		}
	};

	const meta = [...document.querySelectorAll("meta[property], meta[name]")]
		.map((element) => ({
			key: (get(element, "property") ?? get(element, "name") ?? "")
				.trim()
				.toLowerCase(),
			content: flat(get(element, "content")).slice(0, 200),
			tag: tag(element),
		}))
		.filter(({ key }) => key.startsWith("og:") || key.startsWith("twitter:"))
		.slice(0, 40);

	const links = [...document.querySelectorAll("link[rel][href]")]
		.map((element) => ({
			rel: (get(element, "rel") ?? "").toLowerCase().split(/\s+/),
			type: (get(element, "type") ?? "").trim().toLowerCase(),
			href: absolute(get(element, "href")),
			tag: tag(element),
		}))
		.filter(({ rel }) =>
			rel.some((token) =>
				[
					"alternate",
					"manifest",
					"icon",
					"apple-touch-icon",
					"apple-touch-icon-precomposed",
				].includes(token),
			),
		)
		.slice(0, 40);

	// The kinds of thing a page describes itself as, from each JSON-LD block.
	const data = [
		...document.querySelectorAll('script[type="application/ld+json"]'),
	]
		.slice(0, 20)
		.map((element) => {
			const text = element.textContent ?? "";
			const types = [];
			const walk = (value) => {
				if (Array.isArray(value)) return value.forEach(walk);
				if (!value || typeof value !== "object") return;
				for (const type of [value["@type"]].flat()) {
					if (typeof type === "string") types.push(type);
				}
				if (value["@graph"]) walk(value["@graph"]);
			};
			try {
				walk(JSON.parse(text));
			} catch {}
			return { types: [...new Set(types)], text: flat(text).slice(0, 160) };
		});

	const worker = (async () => {
		try {
			const registration = await Promise.race([
				navigator.serviceWorker?.getRegistration(),
				new Promise((resolve) => setTimeout(resolve, timeout)),
			]);
			const active =
				registration?.active ??
				registration?.waiting ??
				registration?.installing;
			return (
				active?.scriptURL ??
				navigator.serviceWorker?.controller?.scriptURL ??
				null
			);
		} catch {
			return null;
		}
	})();

	// A file at the site's root, unless what comes back is the site's own
	// page standing in for a missing one.
	const file = async (path) => {
		try {
			const response = await fetch(new URL(path, location.origin), {
				credentials: "same-origin",
				signal: AbortSignal.timeout(timeout),
			});
			const type = response.headers.get("content-type") ?? "";
			if (!response.ok || type.includes("html")) return null;
			return {
				from: response.url,
				text: (await response.text()).slice(0, 50_000),
			};
		} catch {
			return null;
		}
	};

	const [robots, sitemap, scriptURL] = await Promise.all([
		file("/robots.txt"),
		file("/sitemap.xml"),
		worker,
	]);

	return {
		url: location.href,
		meta,
		links,
		data,
		worker: scriptURL,
		robots,
		sitemap: sitemap && {
			from: sitemap.from,
			text: sitemap.text.slice(0, 5000),
		},
	};
}
