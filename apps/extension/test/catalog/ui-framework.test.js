import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect, probes } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("a key that only starts like Preact's is not Preact", () => {
	const wanted = probes(technologies);
	assert.ok(wanted.domKeyExact.includes("__k"));
	assert.ok(!wanted.domKey.includes("__k"));
});

test("Solid 2, from the keys it renamed", () => {
	finds([
		{ name: "Solid", version: "2", page: { domKey: ["_$$click"] } },
		{
			name: "Solid",
			version: "2",
			page: {
				js: { _$HY: true },
				script: scripts('const $$EVENT_OWNER = "_$SOLID_EVENT_OWNER";'),
			},
		},
	]);
	// Solid 1 still shows, with no version it doesn't leave
	const one = detect(
		page({ js: { _$HY: true }, domKey: ["$$click"] }),
		technologies,
	).find((tech) => tech.name === "Solid");
	assert.ok(one);
	assert.equal(one.version, undefined);
});

test("Mithril, from its redraw, its file or its messages", () => {
	finds([
		{ name: "Mithril", page: { js: { "m.redraw.sync": true } } },
		{
			name: "Mithril",
			version: "2.3.6",
			page: {
				resources: ["https://unpkg.com/mithril@2.3.6/mithril.min.js"],
			},
		},
		{
			name: "Mithril",
			page: {
				script: scripts(
					'if(e!=null&&typeof e.view!=="function")throw new TypeError("m.mount expects a component, not a vnode.")',
				),
			},
		},
	]);
	// a site's own m, as many minified scripts have
	const found = names(
		detect(page({ js: { m: true, "m.redraw": true } }), technologies),
	);
	assert.ok(!found.includes("Mithril"));
});

// lookmovie2.to bundles its browser build, which sets `window.PetiteVue`
test("Petite-Vue from the global its browser build registers", () => {
	finds([
		{ name: "Petite-Vue", page: { js: { "PetiteVue.createApp": true } } },
	]);
	// Vue itself is not Petite-Vue
	const found = names(
		detect(page({ js: { "Vue.createApp": true } }), technologies),
	);
	assert.ok(!found.includes("Petite-Vue"));
});
