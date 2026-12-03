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
