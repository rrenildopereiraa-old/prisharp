import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

test("look-alikes of video, map and cookie banner services are not them", () => {
	/** @type {[string, object][]} */
	const cases = [
		// a link to a video, and its thumbnail
		[
			"YouTube",
			{
				html: '<a href="https://www.youtube.com/watch?v=bHQqvYy5KYo">',
				resources: ["https://i.ytimg.com/vi/bHQqvYy5KYo/hqdefault.jpg"],
			},
		],
		["Vimeo", { resources: ["https://i.vimeocdn.com/video/1234-d_640"] }],
		// a page that borrows Video.js's class name for its own player
		["Video.js", { classes: ["video-js"] }],
		// a link to a place, which opens Google Maps elsewhere
		[
			"Google Maps",
			{ html: '<a href="https://www.google.com/maps/place/IKEA">' },
		],
		// another library's global named L, and Leaflet's stylesheet alone
		["Leaflet", { js: { "L.version": "1.9.4" } }],
		["Leaflet", { css: ".leaflet-container { overflow: hidden; }" }],
		// the AdSense tag, which sets up the googlefc queue for itself
		[
			"Funding Choices",
			{
				js: { googlefc: true },
				resources: [
					"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js",
				],
			},
		],
		// links to the services' own sites, from a privacy policy
		[
			"iubenda",
			{
				html: '<a href="https://www.iubenda.com/privacy-policy/123" class="iubenda-white">',
			},
		],
		["Cookiebot", { js: { CookieConsent: true } }],
		["CookieYes", { html: '<a href="https://www.cookieyes.com/">' }],
		["Didomi", { resources: ["https://www.didomi.io/logo.svg"] }],
	];
	for (const [name, evidence] of cases) {
		const found = names(detect(page(evidence), technologies));
		assert.ok(
			!found.some((found) => found.startsWith(name)),
			`${name} not in ${found.join(", ")}`,
		);
	}
});

test("cookie banners, from their scripts and globals", () => {
	finds([
		{
			name: "Sourcepoint",
			page: {
				resources: [
					"https://cdn.privacy-mgmt.com/unified/wrapperMessagingWithoutDetection.js",
				],
			},
		},
		{
			name: "Usercentrics",
			page: { resources: ["https://web.cmp.usercentrics.eu/ui/loader.js"] },
		},
		{ name: "Usercentrics", page: { js: { UC_UI: true } } },
		{
			name: "TrustArc",
			page: {
				resources: ["https://consent.trustarc.com/asset/notice.js/v/3199e04"],
			},
		},
		{ name: "TrustArc", page: { js: { truste: true } } },
		{
			name: "Axeptio",
			page: { resources: ["https://static.axept.io/sdk.js"] },
		},
		{ name: "Axeptio", page: { js: { axeptioSettings: true } } },
		{
			name: "Osano",
			page: {
				resources: [
					"https://cmp.osano.com/2sUBzx7wRdAfu6J2kkS/8e547744-886f-4a9b-a90f-7e96a47aa604/osano.js",
				],
			},
		},
		{ name: "Osano", page: { js: { Osano: true } } },
		{
			name: "CookieFirst",
			page: {
				resources: [
					"https://consent.cookiefirst.com/sites/doofinder.com-0ba064dd-9d44-4b09-ae5a-b8ddc43e9885/consent.js",
				],
			},
		},
		{ name: "CookieFirst", page: { js: { CookieFirst: true } } },
	]);
});
