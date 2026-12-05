import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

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

test("Klaro, Termly and Complianz, from their scripts and settings", () => {
	finds([
		{
			name: "Klaro",
			page: { js: { "klaro.renderContextualConsentNotices": true } },
		},
		{
			name: "Klaro",
			page: {
				resources: [
					"https://api.kiprotect.com/v1/privacy-managers/39cd5ca70a9386e1510002594fc54bbb/klaro.js",
				],
			},
		},
		{
			name: "Klaro",
			version: "0.7.22",
			page: {
				script: scripts(
					'function zn(){return"v"==="v0.7.22"[0]?"v0.7.22".slice(1):"v0.7.22"}',
				),
			},
		},
		{
			name: "Termly",
			page: {
				resources: [
					"https://app.termly.io/resource-blocker/9598d17a-6c78-437c-83a3-52d50ae899fd?autoBlock=off",
				],
			},
		},
		{ name: "Termly", page: { js: { "Termly.getConsentState": true } } },
		{
			name: "Complianz",
			version: "7.6.7",
			page: { js: { "complianz.version": "7.6.7" } },
		},
		{
			name: "Complianz",
			page: { dom: { "#cmplz-cookiebanner-container|": true } },
		},
		{
			name: "Complianz",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/complianz-gdpr/cookiebanner/js/complianz.min.js?ver=7.6.7",
				],
			},
		},
	]);
	// a site's own klaro object, a page about Termly, and Complianz's badge
	// image on a site that doesn't run it
	const found = names(
		detect(
			page({
				js: { klaro: true, Termly: true, complianz: true },
				resources: [
					"https://example.com/js/klaro-setup.js",
					"https://termly.io/products/cookie-consent-manager/",
					"https://complianz.io/wp-content/uploads/badge.svg",
				],
			}),
			technologies,
		),
	);
	for (const name of ["Klaro", "Termly", "Complianz"])
		assert.ok(!found.some((one) => one.startsWith(name)), name);
});

// found by counting the outside hosts the 10,000 crawled sites load files from
test("InMobi Choice, Consentmanager, from their scripts and calls", () => {
	finds([
		{
			name: "InMobi Choice",
			page: {
				resources: ["https://cmp.inmobi.com/tcfv2/cmp2.js?referer=example.com"],
			},
		},
		{
			name: "InMobi Choice",
			page: {
				resources: [
					"https://cmp.inmobi.com/choice/Vy6kheBAL7RRt/www.example.com/choice.js?tag_version=V3",
				],
			},
		},
		{
			name: "Consentmanager",
			page: {
				resources: ["https://cdn.consentmanager.net/delivery/js/cmp_en.min.js"],
			},
		},
		{
			name: "Consentmanager",
			page: {
				resources: [
					"https://b.delivery.consentmanager.net/delivery/cmp.php?&cdid=e65b3e07d244d",
				],
			},
		},
	]);
});

test("InMobi Choice is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://api.w.inmobi.com/openrtb/bidder/prebidjs"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("InMobi Choice"), found.join(", "));
});

test("Consentmanager is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.consentmanager.net/en/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Consentmanager"), found.join(", "));
});

// a second batch from the same count of outside hosts
test("DataGrail, from their scripts and calls", () => {
	finds([
		{
			name: "DataGrail",
			page: {
				resources: [
					"https://api.consentjs.datagrail.io/d83f2fa0-ce1e-4fcc-8af8-c3be802350b1/bacae6ac-61dc-458e-a1b5-6f1a2b3c4d5e/consent-loader.js",
				],
			},
		},
		{
			name: "DataGrail",
			page: {
				resources: [
					"https://api.consentjs.datagrail.io/consent/d83f2fa0-ce1e-4fcc-8af8-c3be802350b1/bacae6ac-61dc-458e-a1b5-6f1a2b3c4d5e/consent.js",
				],
			},
		},
	]);
});

test("DataGrail is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.datagrail.io/favicon-32x32.png"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("DataGrail"), found.join(", "));
});
