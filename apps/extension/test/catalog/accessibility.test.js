import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

test("translation and accessibility widgets, from the scripts they load", () => {
	finds([
		{
			name: "Weglot",
			page: { resources: ["https://cdn.weglot.com/weglot.min.js"] },
		},
		{
			name: "Localize",
			page: { resources: ["https://global.localizecdn.com/localize.js"] },
		},
		{
			name: "Localize",
			page: { resources: ["https://cdn.localizejs.com/localize.js"] },
		},
		{
			name: "GTranslate",
			page: {
				resources: ["https://cdn.gtranslate.net/widgets/latest/dropdown.js"],
			},
		},
		{
			name: "UserWay",
			page: { resources: ["https://cdn.userway.org/widget.js"] },
		},
		{
			name: "accessiBe",
			page: { resources: ["https://acsbapp.com/apps/app/dist/js/app.js"] },
		},
		{
			name: "AudioEye",
			page: { resources: ["https://wsmcdn.audioeye.com/aem.js"] },
		},
		{
			name: "AudioEye",
			page: { resources: ["https://ws.audioeye.com/ae.js"] },
		},
		{
			name: "EqualWeb",
			version: "5.0.10",
			page: {
				resources: ["https://cdn.equalweb.com/core/5.0.10/accessibility.js"],
			},
		},
		{
			name: "EqualWeb",
			version: "4.5.12",
			page: { js: { "interdeal.version": "4.5.12" } },
		},
	]);
});

test("Transifex, from Transifex Live", () => {
	finds([
		{
			name: "Transifex",
			page: { resources: ["https://cdn.transifex.com/live.js"] },
		},
	]);
	// Transifex's own site
	const found = names(
		detect(
			page({
				resources: ["https://www.transifex.com/product/transifex-live/"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Transifex"));
});

// wayground.com serves Crowdin's Website Translator from its own address
test("Crowdin, from its Website Translator", () => {
	finds([
		{
			name: "Crowdin",
			page: {
				resources: [
					"https://website-translator.app.crowdin.net/assets/proxy-translator.js",
				],
			},
		},
		{ name: "Crowdin", page: { js: { CROWDIN_CRAWLED_STRINGS: true } } },
	]);
	// a link to a project on Crowdin, and a site's own setting that names it
	const found = names(
		detect(
			page({
				resources: ["https://crowdin.com/project/namemc"],
				js: { IS_I18N_SEO_IGNORE_CROWDIN: true },
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Crowdin"));
});

// from the fourth batch of the same count of outside hosts
test("VLibras, from its script", () => {
	finds([
		{
			name: "VLibras",
			page: { resources: ["https://vlibras.gov.br/app/vlibras-plugin.js"] },
		},
	]);
});

test("VLibras is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://vlibras.gov.br/app/assets/images/vlibras-access.svg",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("VLibras"), found.join(", "));
});
