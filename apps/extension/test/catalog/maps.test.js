import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("MapLibre GL, from the box it draws in, its file or its banner", () => {
	finds([
		{ name: "MapLibre GL", page: { dom: { ".maplibregl-map|": true } } },
		{
			name: "MapLibre GL",
			version: "6.20.0",
			page: {
				resources: [
					"https://unpkg.com/maplibre-gl@6.20.0/dist/maplibre-gl.mjs",
				],
			},
		},
		{
			name: "MapLibre GL",
			version: "6.20.0",
			page: {
				script: scripts(
					"/**\n* MapLibre GL JS\n* @license 3-Clause BSD. Full text of license: https://github.com/maplibre/maplibre-gl-js/blob/v6.20.0/LICENSE.txt\n*/",
				),
			},
		},
	]);
	// Mapbox GL, which MapLibre forked from, and its tiles on a page without it
	const found = names(
		detect(
			page({
				dom: { ".mapboxgl-map|": true },
				resources: ["https://demotiles.maplibre.org/style.json"],
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Mapbox"));
	assert.ok(!found.some((one) => one.startsWith("MapLibre")));
});

test("HERE Maps, from its Maps API for JavaScript, with the version", () => {
	finds([
		{
			name: "HERE Maps",
			version: "3.1",
			page: { resources: ["https://js.api.here.com/v3/3.1/mapsjs-ui.css"] },
		},
		{
			name: "HERE Maps",
			version: "3.1",
			page: { resources: ["https://js.api.here.com/v3/3.1/mapsjs-core.js"] },
		},
	]);
	// HERE's own site
	const found = names(
		detect(
			page({
				resources: ["https://www.here.com/sites/default/files/logo.svg"],
			}),
			technologies,
		),
	);
	assert.ok(!found.some((name) => name.startsWith("HERE Maps")));
});
