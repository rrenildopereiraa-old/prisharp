import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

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

test("LaunchDarkly, from where its client reads a visitor's flags", () => {
	finds([
		{
			name: "LaunchDarkly",
			page: {
				resources: [
					"https://app.launchdarkly.com/sdk/evalx/691f98ebed094f09c14ffbeb/contexts/eyJraW5k",
				],
			},
		},
		{
			name: "LaunchDarkly",
			page: {
				resources: [
					"https://clientstream.launchdarkly.com/eval/691f98ebed094f09c14ffbeb/eyJraW5k",
				],
			},
		},
	]);
	// its docs and marketing site are not its client
	const found = names(
		detect(
			page({ resources: ["https://launchdarkly.com/docs/sdk/client-side"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("LaunchDarkly"));
});

test("Kameleoon, from its engine and the API it sets", () => {
	finds([
		{
			name: "Kameleoon",
			page: { resources: ["https://otv7gal6z6.kameleoon.io/engine.js"] },
		},
		{ name: "Kameleoon", page: { js: { "Kameleoon.API.Core": true } } },
	]);
	// a page that only links to its site, or names a global alike
	const found = names(
		detect(
			page({
				resources: ["https://www.kameleoon.com/en/blog"],
				js: { kameleoonQueue: true },
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Kameleoon"));
});

// bolt.new bundles the SDK, and its page lists too many requests for the
// browser to keep the one to LaunchDarkly
test("LaunchDarkly from its SDK's error names in a site's code", () => {
	finds([
		{
			name: "LaunchDarkly",
			page: {
				script: scripts(
					"Mt=e(`LaunchDarklyUnexpectedResponseError`),Nt=e(`LaunchDarklyInvalidEnvironmentIdError`),Lt=e(`LaunchDarklyInvalidUserError`)",
				),
			},
		},
	]);
	const found = names(
		detect(
			page({ script: scripts('const blog="LaunchDarkly feature flags"') }),
			technologies,
		),
	);
	assert.ok(!found.includes("LaunchDarkly"));
});

test("Unleash, from where its frontend SDK reads a visitor's flags", () => {
	finds([
		{
			name: "Unleash",
			page: {
				resources: [
					"https://eu.app.unleash-hosted.com/eukk0056/api/frontend/?sessionId=1",
				],
			},
		},
		{
			name: "Unleash",
			page: {
				resources: ["https://unleash.artsy.net/api/frontend?sessionId=8e8d6d"],
			},
		},
		{
			name: "Unleash",
			page: {
				resources: [
					"https://www.telia.se/.api/sitewide-unleash-edge/api/proxy?sessionId=1",
				],
			},
		},
	]);
	// a picture and a page with the word in their names, and Unleash's own site
	const found = names(
		detect(
			page({
				resources: [
					"https://media.example.com/i/Arcana-Unleashed-Banner-Desktop.jpg",
					"https://www.hellowork.com/fr-fr/unleash/hw_web_classic_serp_migration/b80e8e88",
					"https://www.getunleash.io/apple-touch-icon.png",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Unleash"));
});

// getepic.com and nfl.com load its SDK, which sets `window.flagsmith`
test("Flagsmith from the global its SDK registers", () => {
	finds([{ name: "Flagsmith", page: { js: { "flagsmith.getFlags": true } } }]);
	// a site's own setting that only names it
	const found = names(
		detect(
			page({ js: { flagsmithHost: "https://flagsmith.example.com" } }),
			technologies,
		),
	);
	assert.ok(!found.includes("Flagsmith"));
});
