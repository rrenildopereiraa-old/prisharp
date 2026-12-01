import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { rebuild, search, unlocked } from "../../scripts/crawl.mjs";
import { detect, probes } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { names } from "../helpers.js";

// a saved site, as the crawl writes one
const record = {
	host: "shop.example",
	url: "https://shop.example/",
	headers: { server: "nginx/1.27.0", via: "1.1 varnish" },
	resources: [
		"https://shop.example/",
		"https://js.userflow.com/es2020/userflow.js",
	],
	meta: { generator: "WordPress 6.8" },
	globals: {
		Kameleoon: { API: { Core: true, Utils: true } },
		klaro: { renderContextualConsentNotices: true, version: true },
		complianz: { version: "7.6.7", region: "eu" },
		siteConfig: { theme: "dark" },
	},
	classes: ["maplibregl-map", "header"],
	attributes: ["data-base-ui-anchor", "class"],
	keys: ["_tippy", "__reactFiber$abc"],
	html: '<html><body><div id="cmplz-cookiebanner-container"></div></body></html>',
	css: "",
	files: [
		{
			url: "https://shop.example/app.js",
			type: "script",
			text: 'throw new TypeError("m.mount expects a component, not a vnode.")',
		},
	],
	found: [],
};

test("a saved site is searched in each field, once per field", () => {
	const hits = search(record, /userflow/i);
	assert.deepEqual(
		hits.map((hit) => hit.field),
		["resources"],
	);
	assert.match(hits[0].text, /js\.userflow\.com/);
	// a path into a global, with its value
	assert.match(search(record, /complianz\.version/)[0].text, /= 7\.6\.7/);
	assert.equal(search(record, /nginx/, ["resources"]).length, 0);
	assert.equal(search(record, /nginx/, ["headers"])[0].field, "headers");
});

test("a saved site rebuilt offline shows what the page showed", () => {
	const wanted = probes(technologies);
	const dom = { "#cmplz-cookiebanner-container|": true };
	const found = names(detect(rebuild(record, wanted, dom), technologies));
	for (const name of [
		"Kameleoon",
		"Klaro",
		"Complianz 7.6.7",
		"Userflow",
		"Mithril",
		"Tippy.js",
		"Base UI",
		"Nginx 1.27.0",
	])
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	// a global of the site's own, and no class that names a library alone
	assert.ok(!found.includes("MapLibre GL"), "classes alone aren't its signal");
});

test("what the catalog read at crawl time wins over the raw page", () => {
	const wanted = probes(technologies);
	const found = names(
		detect(
			rebuild(
				{
					...record,
					globals: {},
					probed: { js: { "complianz.version": "7.6.8" } },
				},
				wanted,
			),
			technologies,
		),
	);
	assert.ok(found.includes("Complianz 7.6.8"));
});

test("a page's own security policy is taken out before it's read again", () => {
	const html =
		'<head><meta http-equiv="Content-Security-Policy" content="require-trusted-types-for \'script\'"><title>x</title></head>';
	assert.equal(unlocked(html), "<head><title>x</title></head>");
});
