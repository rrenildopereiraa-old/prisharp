import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

test("site generators read their version from the generator tag", () => {
	for (const [generator, expected] of [
		["Eleventy v3.1.2", "Eleventy 3.1.2"],
		["Eleventy (Build Awesome) v4.0.0", "Eleventy 4.0.0"],
		["Jekyll v4.3.4", "Jekyll 4.3.4"],
		["Hexo 7.3.0", "Hexo 7.3.0"],
		["VuePress 2.0.0-rc.24", "VuePress 2.0.0-rc.24"],
		["Rspress v2.1.4", "Rspress 2.1.4"],
	]) {
		const found = names(detect(page({ meta: { generator } }), technologies));
		assert.ok(found.includes(expected), `${expected} in ${found.join(", ")}`);
	}
});

test("Nextra, from its CSS variables", () => {
	const css = ":root{--nextra-navbar-height:64px;--nextra-primary-hue:212deg}";
	assert.ok(names(detect(page({ css }), technologies)).includes("Nextra"));
});

test("Fumadocs, from the theme variables of any version", () => {
	for (const css of [
		":root{--color-fd-background:hsl(0,0%,96%);--color-fd-primary:#000}",
		":root{--fd-nav-height:56px;--fd-layout-width:1400px}",
	]) {
		const found = names(detect(page({ css }), technologies));
		assert.ok(found.includes("Fumadocs"), css);
		assert.ok(found.includes("React"), "Fumadocs implies React");
	}
	const nextra = ":root{--nextra-navbar-height:64px;--feed-width:20rem}";
	assert.ok(
		!names(detect(page({ css: nextra }), technologies)).includes("Fumadocs"),
	);
});

test("app frameworks and site generators, from what they leave", () => {
	finds([
		{ name: "Flutter", page: { js: { "_flutter.buildConfig": true } } },
		{
			name: "Flutter",
			page: { dom: { "flutter-view, flt-glass-pane|": true } },
		},
		{
			name: "Fresh",
			page: {
				resources: ["https://usefresh.dev/prism.css?__frsh_c=xgy2x0824p5j"],
			},
		},
		{
			name: "Preact",
			page: { dom: { "[data-frsh-key], script#__FRSH_STATE|": true } },
		},
		{
			name: "MkDocs",
			version: "1.6.1",
			page: { meta: { generator: "mkdocs-1.6.1, mkdocs-material-9.8.1" } },
		},
		{
			name: "Material for MkDocs",
			version: "9.8.1",
			page: { meta: { generator: "mkdocs-1.6.1, mkdocs-material-9.8.1" } },
		},
		{
			name: "Sphinx",
			page: {
				resources: [
					"https://docs.python.org/3/_static/documentation_options.js?v=c6788839",
				],
			},
		},
		{
			name: "Docsify",
			version: "5.1.0",
			page: { js: { "Docsify.version": "5.1.0", $docsify: true } },
		},
		{ name: "GitBook", page: { meta: { generator: "GitBook (d51605f)" } } },
		{ name: "Mintlify", page: { meta: { generator: "Mintlify" } } },
		{
			name: "Mintlify",
			page: { headers: { "x-mintlify-client-version": "0.0.4347" } },
		},
		{
			name: "Read the Docs",
			page: { headers: { "x-rtd-domain": "docs.readthedocs.com" } },
		},
	]);
});

test("a second generator tag is read too: Astro's, then Starlight's", () => {
	const found = names(
		detect(
			page({
				meta: { generator: "Astro v5.16.0" },
				metas: { generator: ["Astro v5.16.0", "Starlight v0.42.7"] },
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Starlight 0.42.7"), found.join(", "));
	assert.ok(
		found.some((name) => name.startsWith("Astro")),
		found.join(", "),
	);
});

// MDN's frontend, which took over from Yari
test("Fred, from its own custom elements", () => {
	finds([
		{
			name: "Fred",
			page: { dom: { "mdn-color-theme, mdn-search-modal|": true } },
		},
	]);
});

test("Fred is not found from a page with no element of its own", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://developer.mozilla.org/static/client/runtime.6490ef63d5012099.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Fred"), found.join(", "));
});
