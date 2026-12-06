import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("Marketo's tracker and its forms, each from its own script", () => {
	finds([
		{
			name: "Marketo",
			page: { resources: ["https://munchkin.marketo.net/munchkin.js"] },
		},
		{ name: "Marketo", page: { js: { "Munchkin.init": true } } },
		{
			name: "Marketo Forms",
			page: {
				resources: ["https://pages.example.com/js/forms2/js/forms2.min.js"],
			},
		},
		{ name: "Marketo Forms", page: { js: { "MktoForms2.loadForm": true } } },
	]);
	const tracker = names(
		detect(
			page({ resources: ["https://munchkin.marketo.net/munchkin.js"] }),
			technologies,
		),
	);
	assert.ok(!tracker.includes("Marketo Forms"), tracker.join(", "));
});

test("video players, chat, scheduling, surveys and messaging", () => {
	finds([
		{
			name: "Brightcove",
			page: {
				resources: [
					"https://players.brightcove.net/6232633676001/bVxoAYQdS_default/index.min.js",
				],
			},
		},
		{
			name: "JW Player",
			version: "8.30.1",
			page: {
				js: {
					"jwplayer.version":
						"8.30.1+commercial_master.549.hls.js@1.4.10.jwplayer@mono",
				},
			},
		},
		{
			name: "Qualified",
			page: {
				resources: [
					"https://js.qualified.com/qualified.js?token=zCnvhQFqeieM7u15",
				],
			},
		},
		{
			name: "Gladly",
			page: {
				resources: [
					"https://cdn.gladly.com/chat-sdk/widget.js?q=1795993004394",
				],
			},
		},
		{
			name: "Calendly",
			page: {
				resources: ["https://assets.calendly.com/assets/external/widget.js"],
			},
		},
		{
			name: "Calendly",
			page: {
				resources: [
					"https://calendly.com/d/cxdh-4sc-qb6/call-with-aspen-admissions?embed_domain=aspenacademy.finalsite.com&embed_type=Inline",
				],
			},
		},
		{
			name: "Formspree",
			page: { dom: { 'form[action^="https://formspree.io/f/"]|': true } },
		},
		{
			name: "Qualtrics",
			page: {
				resources: [
					"https://znbcr1fe9iqohckzz-aetnadigital.siteintercept.qualtrics.com/WRSiteInterceptEngine/?Q_ZID=ZN_bCr1Fe9iQOHCKzz",
				],
			},
		},
		{
			name: "Braze",
			version: "6.2",
			page: {
				resources: ["https://js.appboycdn.com/web-sdk/6.2/braze.min.js"],
			},
		},
		{
			name: "Braze",
			page: { resources: ["https://sdk.iad-05.braze.com/api/v3/data/"] },
		},
	]);
});

test("Typeform, from its embed script", () => {
	finds([
		{ name: "Typeform", page: { js: { "tf.createSidetab": true } } },
		{
			name: "Typeform",
			page: { resources: ["https://embed.typeform.com/next/embed.js"] },
		},
	]);
	// TensorFlow.js also sets window.tf, and a link to a form loads nothing
	const found = names(
		detect(
			page({
				js: { "tf.version": "4.22.0" },
				html: '<a href="https://form.typeform.com/to/abc123">Sign up</a>',
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Typeform"));
});

// rudderstack.com's code sends its form to Basin's endpoint
test("Basin from a form sent to its endpoint", () => {
	finds([
		{
			name: "Basin",
			page: { dom: { 'form[action^="https://usebasin.com/f/"]|': true } },
		},
		{
			name: "Basin",
			page: {
				script: scripts(
					'await fetch(`https://usebasin.com/f/${e}`,{method:"post",body:JSON.stringify(t)})',
				),
			},
		},
	]);
	// a link to Basin's own site
	const found = names(
		detect(
			page({
				resources: ["https://usebasin.com/pricing"],
				script: scripts('const help="https://usebasin.com/docs"'),
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Basin"));
});

// a fourth batch from the same count of outside hosts
test("Digioh, OptinMonster, from their scripts and calls", () => {
	finds([
		{
			name: "Digioh",
			page: {
				resources: [
					"https://www.lightboxcdn.com/vendor/474a4045-633c-42d5-8a01-35be527d3b9a/lightbox_inline.js",
				],
			},
		},
		{
			name: "OptinMonster",
			page: { resources: ["https://a.omappapi.com/app/js/api.min.js"] },
		},
	]);
});

test("Digioh is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: ["https://www.lightboxcdn.com/static/fb_lightbox.1.2.3.css"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Digioh"), found.join(", "));
});

test("OptinMonster is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://a.omappapi.com/app/js/api.min.css"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("OptinMonster"), found.join(", "));
});
