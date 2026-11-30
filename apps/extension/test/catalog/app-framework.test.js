import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { categories, technologies } from "../../src/catalog/catalog.js";
import { names, page, scripts } from "../helpers.js";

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
