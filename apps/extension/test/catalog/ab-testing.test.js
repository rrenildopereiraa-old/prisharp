import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

test("A/B testing tools, from their snippets", () => {
	finds([
		{
			name: "Optimizely",
			page: { resources: ["https://cdn.optimizely.com/js/26942930964.js"] },
		},
		{ name: "Optimizely", page: { js: { "optimizely.initialized": true } } },
		{ name: "VWO", page: { js: { _vwo_acc_id: "1271785" } } },
		{
			name: "VWO",
			page: {
				resources: ["https://dev.visualwebsiteoptimizer.com/j.php?a=1271785"],
			},
		},
		{
			name: "GrowthBook",
			version: "2.2.0",
			page: { js: { "_growthbook.version": "2.2.0" } },
		},
		{
			name: "GrowthBook",
			page: {
				resources: [
					"https://cdn.jsdelivr.net/npm/@growthbook/growthbook/dist/bundles/auto.min.js",
				],
			},
		},
	]);
	// the images of Optimizely's content platform are not its A/B testing
	const resources = ["https://images3.cmp.optimizely.com/Zz03NDNh"];
	assert.ok(
		!names(detect(page({ resources }), technologies)).includes("Optimizely"),
	);
});
