import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { categories, technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("Next.js reads its version and implies React", () => {
	const found = detect(
		page({
			js: { "next.version": "16.4.2", TURBOPACK: true },
			headers: { "x-vercel-id": "gru1::x" },
		}),
		technologies,
		categories,
	);
	assert.deepEqual(names(found), [
		"Next.js 16.4.2",
		"React",
		"Turbopack",
		"Vercel",
	]);
});

test("frameworks, from the data, headers and globals they leave", () => {
	const found = names(
		detect(
			page({
				dom: {
					"[data-page*='component'][data-page*='props'], script[data-page][type='application/json']|": true,
				},
				js: {
					__meteor_runtime_config__: true,
					"Backbone.VERSION": "1.6.1",
					"ko.version": "3.5.3",
				},
				headers: { "powered-by": "Shopify, Oxygen, Hydrogen" },
				html: '<script>throw Error("https://github.com/elm/core/blob/1.0.0/hints/"+n+".md")</script>',
				attrPrefix: ["data-signals", "data-on:"],
			}),
			technologies,
		),
	);
	for (const name of [
		"Inertia.js",
		"Meteor",
		"Hydrogen",
		"Elm",
		"Datastar",
		"Backbone.js 1.6.1",
		"Knockout.js 3.5.3",
	]) {
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("Elm, from the key its virtual DOM sets", () => {
	const found = names(
		detect(page({ domKey: ["elm_event_node_ref"] }), technologies),
	);
	assert.ok(found.includes("Elm"));
});

test("Elm, from the hint link its optimized code builds errors from", () => {
	const found = names(
		detect(
			page({
				script: scripts(
					'function D(n){throw Error("https://github.com/elm/core/blob/1.0.0/hints/"+n+".md")}',
				),
			}),
			technologies,
		),
	);
	assert.deepEqual(found, ["Elm"]);
});

test("a global named Elm alone is not Elm", () => {
	const found = names(detect(page({ js: { Elm: true } }), technologies));
	assert.ok(!found.includes("Elm"));
});

test("Leptos and Dioxus, from what each puts on the page", () => {
	finds([
		// leptos.dev, benw.is and thkitchensappliances.com
		{ name: "Leptos", page: { js: { __RESOURCE_RESOLVERS: true } } },
		// leptos.dev, in its islands mode
		{ name: "Leptos", page: { dom: { "leptos-island|": true } } },
		// dioxuslabs.com
		{ name: "Dioxus", page: { js: { __dx_mainWasm: true } } },
		{
			name: "Dioxus",
			page: {
				resources: [
					"https://dioxuslabs.com/assets/dioxus_docs_site_bg-dxh4e56b9a3a234532.wasm",
				],
			},
		},
	]);
});

test("a hashed file that only has dxh in its name is not Dioxus", () => {
	// as doc.govt.nz, a Vite build whose hash happens to start with DxH
	const found = names(
		detect(
			page({
				resources: [
					"https://www.doc.govt.nz/static/doc-front-end/chunks/js/DocMultiCategory.async-DxHdJh73.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Dioxus"));
});

test("Wasp and Enhance, from what each server hands the page", () => {
	finds([
		// opensaas.sh
		{ name: "Wasp", page: { js: { __WASP_SSR_DATA__: true } } },
		// enhance.dev and jlipps.com
		{
			name: "Enhance",
			page: {
				headers: {
					"server-timing":
						'api;desc="enhance-api";dur=276,elements;desc="enhance-elements";dur=0.839,html;desc="enhance-html";dur=145',
				},
			},
		},
	]);
});

test("a timing named for another app's enhance step is not Enhance", () => {
	const found = names(
		detect(
			page({
				headers: { "server-timing": 'image;desc="enhance";dur=12, db;dur=3' },
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Enhance"));
});
