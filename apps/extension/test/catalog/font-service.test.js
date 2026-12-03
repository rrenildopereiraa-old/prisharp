import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

test("a preconnect address alone shows nothing, and Google Fonts and PostHog show from what they load", () => {
	const bare = names(
		detect(
			page({
				resources: [
					"https://fonts.googleapis.com/",
					"https://us.i.posthog.com/",
				],
			}),
			technologies,
		),
	);
	assert.ok(!bare.includes("Google Fonts"), bare.join(", "));
	assert.ok(!bare.includes("PostHog"), bare.join(", "));
	const found = names(
		detect(
			page({
				css: "@font-face{font-family:EB Garamond;src:url(https://fonts.gstatic.com/s/ebgaramond/v33/a.woff2)}",
				resources: [
					"https://resend.com/relay-qWzP/static/1.438.21/posthog-recorder.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Google Fonts"), found.join(", "));
	assert.ok(found.includes("PostHog"), found.join(", "));
});

test("Fontsource, from the names its packages give font files, and not from other fonts", () => {
	for (const url of [
		"https://www.prisharp.com/assets/instrument-serif-latin-400-normal-DnYpCC2O.woff2",
		"https://www.prisharp.com/assets/geist-mono-latin-wght-normal-XN7g48iV.woff2",
		"https://example.com/files/inter-cyrillic-ext-700-italic.woff",
		"https://cdn.jsdelivr.net/fontsource/fonts/inter@latest/latin-400-normal.woff2",
	]) {
		assert.ok(
			names(detect(page({ resources: [url] }), technologies)).includes(
				"Fontsource",
			),
			url,
		);
	}
	for (const url of [
		"https://example.com/_next/static/media/inter-latin.9a3b1bc220d426ef.woff2",
		"https://example.com/fonts/inter-v12-latin-regular.woff2",
		"https://example.com/fonts/InterVariable.woff2",
		"https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2",
	]) {
		assert.ok(
			!names(detect(page({ resources: [url] }), technologies)).includes(
				"Fontsource",
			),
			url,
		);
	}
});

test("Fontshare, from the stylesheet a site asks it for", () => {
	finds([
		{
			name: "Fontshare",
			page: {
				resources: [
					"https://api.fontshare.com/v2/css?f[]=satoshi@900,700,500,300,400&display=swap",
				],
			},
		},
	]);
	// Fontshare's own site
	const found = names(
		detect(
			page({ resources: ["https://www.fontshare.com/static/favicon.png"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Fontshare"));
});
