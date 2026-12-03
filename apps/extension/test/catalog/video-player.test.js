import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("video, map and cookie banner services, from what each loads", () => {
	/** @type {[string, object][]} */
	const cases = [
		[
			"YouTube",
			{
				dom: {
					"iframe[src*='youtube.com/embed/'], iframe[src*='youtube-nocookie.com/embed/']|": true,
				},
			},
		],
		[
			"YouTube",
			{ resources: ["https://www.youtube-nocookie.com/embed/bHQqvYy5KYo"] },
		],
		["YouTube", { js: { "YT.Player": true } }],
		[
			"Vimeo",
			{ resources: ["https://player.vimeo.com/video/1051369991?h=7d9a692c1c"] },
		],
		["Vimeo", { js: { "Vimeo.Player": true } }],
		[
			"Vimeo",
			{
				script: scripts(
					"/*! @vimeo/player v2.30.4 | (c) 2026 Vimeo | MIT License | https://github.com/vimeo/player.js */",
				),
			},
		],
		["Video.js 8.10.0", { js: { "videojs.VERSION": "8.10.0" } }],
		[
			"Video.js 8.10.0",
			{
				script: scripts(
					"/**\n * @license\n * Video.js 8.10.0 <http://videojs.com/>\n * Copyright Brightcove, Inc.",
				),
			},
		],
		["Video.js", { classes: ["video-js", "vjs-control-bar"] }],
		["Google Maps 3.67.1d", { js: { "google.maps.version": "3.67.1d" } }],
		[
			"Google Maps",
			{
				resources: [
					"https://maps.googleapis.com/maps/api/js?key=AIza&callback=initMap",
				],
			},
		],
		[
			"Google Maps",
			{ resources: ["https://www.google.com/maps/embed?pb=!1m18!1m12"] },
		],
		[
			"Leaflet 1.9.4",
			{
				script: scripts(
					"/* @preserve\n * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com",
				),
			},
		],
		[
			"Leaflet 1.9.4",
			{
				js: { "L.version": "1.9.4" },
				classes: ["leaflet-container", "leaflet-pane"],
			},
		],
		[
			"Funding Choices",
			{
				resources: [
					"https://fundingchoicesmessages.google.com/i/8095840?ers=3",
				],
			},
		],
		["Funding Choices", { js: { "googlefc.ConsentStatusEnum": true } }],
		[
			"CookieYes",
			{
				resources: [
					"https://cdn-cookieyes.com/client_data/e5ee5d26e0341217ffb7eccd/script.js",
				],
			},
		],
		["CookieYes", { js: { getCkyConsent: true } }],
		[
			"Cookiebot",
			{
				resources: [
					"https://consent.cookiebot.com/uc.js?cbid=c99c74a8-8388-4b1a-85d7-bea3bbed4aca",
				],
			},
		],
		["Cookiebot", { dom: { "#CybotCookiebotDialog|": true } }],
		["iubenda", { resources: ["https://cdn.iubenda.com/cs/iubenda_cs.js"] }],
		["iubenda", { js: { "_iub.csConfiguration": true } }],
		[
			"Didomi",
			{
				resources: [
					"https://sdk.privacy-center.org/7dd8ec4e-746c-455e-a610-99121b4148df/loader.js",
				],
			},
		],
		["Didomi", { js: { "Didomi.getUserStatus": true } }],
	];
	for (const [name, evidence] of cases) {
		const found = names(detect(page(evidence), technologies));
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("video hosts, from their players and streams", () => {
	finds([
		{ name: "Wistia", page: { js: { "Wistia.api": true } } },
		{
			name: "Wistia",
			page: {
				resources: ["https://fast.wistia.com/embed/medias/i5voqxuarc/swatch"],
			},
		},
		{ name: "Vidyard", page: { js: { "VidyardV4.api": true } } },
		{
			name: "Vidyard",
			page: { resources: ["https://play.vidyard.com/embed/v4.js"] },
		},
		{
			name: "Mux",
			page: {
				resources: [
					"https://stream.mux.com/61zK4LlhV9P00tpGpsH7Fc00T58eR7m63b.m3u8",
				],
			},
		},
		{ name: "Mux", page: { dom: { "mux-player, mux-video|": true } } },
	]);
});

test("Firework, from its newer script host", () => {
	finds([
		{
			name: "Firework",
			page: { resources: ["https://asset.fwpub1.com/js/fwn.js"] },
		},
	]);
	const found = names(
		detect(page({ resources: ["https://example.com/fwn.js"] }), technologies),
	);
	assert.ok(!found.includes("Firework"));
});

test("Plyr, from its files on its own CDN or a package CDN, with the version", () => {
	finds([
		{
			name: "Plyr",
			version: "3.8.4",
			page: { resources: ["https://cdn.plyr.io/3.8.4/plyr.js"] },
		},
		{
			name: "Plyr",
			version: "3.7.8",
			page: {
				resources: ["https://cdn.plyr.io/3.7.8/plyr.polyfilled.js?ver=1.0"],
			},
		},
		{
			name: "Plyr",
			version: "3.7.2",
			page: {
				resources: ["https://cdn.jsdelivr.net/npm/plyr@3.7.2/dist/plyr.css"],
			},
		},
	]);
	// another player's stylesheet with plyr in its name, and a site's own copy
	const found = names(
		detect(
			page({
				resources: [
					"https://player.gliacloud.com/p/embed/gc-instream-plyr.css?v=0.4.214",
					"https://www.mova.tech/cdn/shop/t/13/assets/plyr.css",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.some((name) => name.startsWith("Plyr")));
});

test("Cloudflare Stream, from its embed player and a site's videos", () => {
	finds([
		{
			name: "Cloudflare Stream",
			page: {
				resources: ["https://embed.cloudflarestream.com/embed/sdk.latest.js"],
			},
		},
		{
			name: "Cloudflare Stream",
			page: {
				resources: [
					"https://customer-ltx6ylk10sje63q6.cloudflarestream.com/84921ef26d48015ab5328c0fcb8c49b7/iframe",
				],
			},
		},
	]);
	// Cloudflare's own pages about Stream
	const found = names(
		detect(
			page({
				resources: [
					"https://www.cloudflare.com/developer-platform/products/cloudflare-stream/",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Cloudflare Stream"));
});
