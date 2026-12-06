import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("analytics and ad tags, from the globals their snippets set and the files they load", () => {
	const cases = [
		{
			name: "Facebook Pixel 2.9.441",
			js: { "fbq.version": "2.9.441" },
			resources: ["https://connect.facebook.net/en_US/fbevents.js"],
		},
		{
			name: "Microsoft Clarity 0.8.80-beta",
			resources: [
				"https://www.clarity.ms/tag/abcdefghij",
				"https://scripts.clarity.ms/0.8.80-beta/clarity.js",
			],
		},
		{
			name: "Yandex Metrica",
			js: { "Ya.Metrika2": true },
			resources: ["https://mc.yandex.ru/metrika/tag.js"],
		},
		{
			name: "Snowplow 4.10.3",
			js: { GlobalSnowplowNamespace: true },
			script: scripts(
				"/*!\n * Web analytics for Snowplow v4.10.3 (http://bit.ly/sp-js)\n */",
			),
		},
		{
			name: "Matomo",
			script: scripts(
				"/*!!\n * Matomo - free/libre analytics platform\n *\n * JavaScript tracking client",
			),
		},
		{ name: "Matomo", js: { "Piwik.getAsyncTrackers": true, _paq: true } },
		{
			name: "TikTok Pixel",
			js: { TiktokAnalyticsObject: "ttq" },
			resources: [
				"https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=C123&lib=ttq",
			],
		},
		{
			name: "Hotjar",
			js: { _hjSettings: true },
			resources: ["https://static.hotjar.com/c/hotjar-1000.js?sv=6"],
		},
		{
			name: "LinkedIn Insight Tag",
			js: { _linkedin_data_partner_ids: "1234567" },
			resources: ["https://snap.licdn.com/li.lms-analytics/insight.min.js"],
		},
		{
			name: "New Relic 1.324.1",
			js: { NREUM: true },
			resources: ["https://js-agent.newrelic.com/nr-spa-1.324.1.min.js"],
		},
		{
			name: "HubSpot Analytics",
			js: { _hsq: true },
			resources: ["https://js.hs-scripts.com/53.js"],
		},
	];
	for (const { name, ...overrides } of cases) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("look-alikes of analytics and ad tags are not them", () => {
	const cases = [
		// Facebook's login and share SDK, not its pixel
		{
			name: "Facebook Pixel",
			resources: ["https://connect.facebook.net/en_US/sdk.js"],
		},
		// VMware's Clarity design system shares the name
		{
			name: "Microsoft Clarity",
			resources: ["https://unpkg.com/@cds/core/global.min.css"],
		},
		// Yandex Maps, not Metrica
		{
			name: "Yandex Metrica",
			resources: ["https://api-maps.yandex.ru/2.1/?lang=en_US"],
		},
		// a site's own global named after the tracker
		{ name: "Snowplow", js: { snowplow: true } },
		// Piwik PRO's tracker fills the same queue
		{ name: "Matomo", js: { _paq: true } },
		// a TikTok video embed
		{ name: "TikTok Pixel", resources: ["https://www.tiktok.com/embed.js"] },
		// a site's own `hj` helper
		{ name: "Hotjar", js: { hj: true } },
		// a LinkedIn profile badge
		{
			name: "LinkedIn Insight Tag",
			resources: ["https://platform.linkedin.com/badges/js/profile.js"],
		},
		{ name: "New Relic", js: { newrelic: true } },
		// HubSpot's forms, which load without its tracking code
		{
			name: "HubSpot Analytics",
			resources: ["https://js.hsforms.net/forms/embed/v2.js"],
		},
	];
	for (const { name, ...overrides } of cases) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(
			!found.some((item) => item.startsWith(name)),
			`${name} not in ${found.join(", ")}`,
		);
	}
});

test("analytics tools, from their globals and the scripts they load", () => {
	finds([
		{ name: "Mixpanel", page: { js: { "mixpanel.__loaded": true } } },
		{
			name: "Mixpanel",
			version: "2.83.0",
			page: {
				resources: ["https://cdn.mxpnl.com/libs/mixpanel-2.83.0.min.js"],
			},
		},
		{
			name: "Amplitude",
			page: {
				resources: ["https://cdn.amplitude.com/script/e3e918f2.experiment.js"],
			},
		},
		{
			name: "Amplitude",
			page: { resources: ["https://api2.amplitude.com/2/httpapi"] },
		},
		{ name: "Heap", page: { js: { "heap.appid": "1489735350" } } },
		{
			name: "Heap",
			page: {
				resources: [
					"https://cdn.us.heap-api.com/v5/heapjs-static/5.3.19/core/heap.js",
				],
			},
		},
		{ name: "FullStory", page: { js: { _fs_namespace: "FS" } } },
		{
			name: "FullStory",
			page: { resources: ["https://edge.fullstory.com/s/fs.js"] },
		},
		{ name: "Pendo", page: { js: { "pendo.VERSION": "2.351.1_prod-io" } } },
		{
			name: "Pendo",
			page: {
				resources: ["https://cdn.pendo.io/agent/static/50ff22c7/pendo.js"],
			},
		},
		{
			name: "Mouseflow",
			version: "19.23",
			page: { js: { "mouseflow.version": "19.23" } },
		},
		{
			name: "Mouseflow",
			page: { resources: ["https://cdn.mouseflow.com/projects/77126e56.js"] },
		},
		{
			name: "Crazy Egg",
			page: {
				resources: ["https://script.crazyegg.com/pages/scripts/0132/3760.js"],
			},
		},
		{
			name: "Lucky Orange",
			page: {
				resources: [
					"https://tools.luckyorange.com/core/lo.js?site-id=a4e370c0",
				],
			},
		},
		{ name: "LogRocket", page: { js: { _lr_loaded: true } } },
		{
			name: "LogRocket",
			page: { resources: ["https://cdn.lr-ingest.com/LogRocket.min.js"] },
		},
		{ name: "Simple Analytics", page: { js: { sa_loaded: true } } },
		{
			name: "Simple Analytics",
			page: { resources: ["https://scripts.simpleanalyticscdn.com/latest.js"] },
		},
		{ name: "GoatCounter", page: { js: { "goatcounter.count": true } } },
		{
			name: "GoatCounter",
			page: { resources: ["https://gc.zgo.at/count.js"] },
		},
		{ name: "Chartbeat", page: { js: { _sf_async_config: true } } },
		{
			name: "Chartbeat",
			page: { resources: ["https://static.chartbeat.com/js/chartbeat_mab.js"] },
		},
		{ name: "Statcounter", page: { js: { _statcounter: true } } },
		{
			name: "Statcounter",
			page: { resources: ["https://www.statcounter.com/counter/counter.js"] },
		},
		{ name: "Clicky", page: { js: { clicky_site_ids: true } } },
		{
			name: "Clicky",
			page: { resources: ["https://static.getclicky.com/js"] },
		},
		{ name: "Contentsquare", page: { js: { CS_CONF: true } } },
		{
			name: "Contentsquare",
			page: { resources: ["https://t.contentsquare.net/uxa/355d5ac78f8a5.js"] },
		},
		{ name: "RudderStack", page: { js: { RudderStackGlobals: true } } },
		{
			name: "RudderStack",
			page: { resources: ["https://cdn.rudderlabs.com/v3/modern/rsa.min.js"] },
		},
		{
			name: "Parse.ly",
			version: "2.3.0",
			page: { js: { "PARSELY.version": "2.3.0" } },
		},
		{
			name: "Parse.ly",
			page: { resources: ["https://cdn.parsely.com/keys/theverge.com/p.js"] },
		},
	]);
});

test("visitor analytics and B2B tags, from the scripts they load", () => {
	finds([
		{
			name: "Segment",
			page: {
				resources: [
					"https://cdn.segment.com/analytics.js/v1/NBBzVMlQO9GFFqU6upGyk4gqf6zV28TH/analytics.min.js",
				],
			},
		},
		{
			name: "Segment",
			page: {
				resources: [
					"https://cdn.segment.com/v1/projects/qbUubtShzPR7jpBCsJDHFRx2LsvwOtx1/settings",
				],
			},
		},
		{
			name: "Quantcast",
			page: { resources: ["https://secure.quantserve.com/quant.js"] },
		},
		{
			name: "Pardot",
			page: { resources: ["https://pi.pardot.com/pd.js"] },
		},
		{ name: "Pardot", page: { js: { piAId: "421422" } } },
		{
			name: "6sense",
			page: {
				resources: [
					"https://j.6sc.co/j/e1a76594-779b-4529-b852-0284e5fe92ab.js",
				],
			},
		},
		{
			name: "Demandbase",
			page: { resources: ["https://tag.demandbase.com/yctzT6hf.min.js"] },
		},
		{
			name: "ZoomInfo",
			page: { resources: ["https://js.zi-scripts.com/zi-tag.js"] },
		},
		{
			name: "Clearbit",
			page: {
				resources: [
					"https://tag.clearbitscripts.com/v1/pk_44f2f0feca41d0f210ba762b7ed91ae7/tags.js",
				],
			},
		},
		{
			name: "Leadfeeder",
			page: {
				resources: ["https://sc.lfeeder.com/lftracker_v1_Xbp1oaEoY9g7EdVj.js"],
			},
		},
		{
			name: "RB2B",
			page: {
				resources: [
					"https://s3-us-west-2.amazonaws.com/b2bjsstore/b/5Z6PVLHY0D6R/reb2b.js.gz",
				],
			},
		},
		{
			name: "Warmly",
			page: {
				resources: [
					"https://opps-widget.getwarmly.com/warmly.js?clientId=15c361f2326fab22f882ca9be9bd9e32",
				],
			},
		},
		{
			name: "Adobe Target",
			version: "2.11.7",
			page: { js: { "adobe.target.VERSION": "2.11.7" } },
		},
		{
			name: "Adobe Target",
			page: {
				resources: [
					"https://twilio.tt.omtrdc.net/rest/v1/delivery?client=twilio&version=2.11.7",
				],
			},
		},
		{
			name: "Akamai mPulse",
			page: {
				resources: [
					"https://s.go-mpulse.net/boomerang/QZZX4-MBWDA-VA3FP-ZCW7N-BZ29K",
				],
			},
		},
		{
			name: "Tealium",
			page: {
				resources: ["https://tags.tiqcdn.com/utag/gusto/main/prod/utag.js"],
			},
		},
		{ name: "Tealium", page: { js: { "utag.cfg.v": "ut4.51.202611231609" } } },
		{
			name: "X Pixel",
			page: { resources: ["https://static.ads-twitter.com/uwt.js"] },
		},
		{
			name: "Outbrain",
			page: { resources: ["https://widgets.outbrain.com/outbrain.js"] },
		},
		{
			name: "G2",
			page: {
				resources: [
					"https://tracking-api.g2.com/attribution_tracking/conversions/1283.js?p=https://www.airtable.com/&e=",
				],
			},
		},
		{
			name: "Capterra",
			page: { resources: ["https://tr.capterra.com/static/wp.js"] },
		},
	]);
});

test("experience analytics, personalization and tag managers, from their scripts", () => {
	finds([
		{ name: "Adobe Analytics", page: { js: { s_c_il: true } } },
		{
			name: "Adobe Analytics",
			version: "2.23.0",
			page: {
				resources: [
					"https://smetrics.lpl.com/b/ss/lpl-global/1/JS-2.23.0-LGU4/s65610517812447?AQB=1&ndh=1",
				],
			},
		},
		{
			name: "Quantum Metric",
			page: {
				resources: ["https://cdn.quantummetric.com/qscripts/quantum-usbank.js"],
			},
		},
		{ name: "Quantum Metric", page: { js: { QuantumMetricAPI: true } } },
		{
			name: "Decibel",
			page: {
				resources: ["https://cdn.decibelinsight.net/i/13798/517613/di.js"],
			},
		},
		{
			name: "Dynamic Yield",
			page: {
				resources: ["https://cdn.dynamicyield.com/api/8777046/api_dynamic.js"],
			},
		},
		{
			name: "Salesforce Personalization",
			page: {
				resources: [
					"https://cdn.evgnet.com/beacon/b55685555553mvdzw3n3n3o2745303/idexx_prod/scripts/evergage.min.js",
				],
			},
		},
		{
			name: "Ensighten",
			page: {
				resources: ["https://nexus.ensighten.com/uw-jal/g_stage/Bootstrap.js"],
			},
		},
		{
			name: "Ensighten",
			page: { js: { "Bootstrapper.ensightenOptions": true } },
		},
	]);
});

test("Google Analytics, from GA4 hits to its newer addresses and through a site's own domain", () => {
	for (const url of [
		"https://www.google-analytics.com/g/s/collect?v=2&_gsid=abc",
		"https://analytics.google.com/g/collect?v=2&tid=G-ABC123",
		"https://collect.example.com/g/collect?v=2&tid=G-QTVTHYLBQS&gtm=45g9",
	]) {
		const found = names(detect(page({ resources: [url] }), technologies));
		assert.ok(found.includes("Google Analytics"), url);
	}
});

test("Vercel Analytics bundled into a site's code, from its queue and its mode", () => {
	const found = names(
		detect(page({ js: { va: true, vam: "production" } }), technologies),
	);
	assert.ok(found.includes("Vercel Analytics"), found.join(", "));
	const one = names(detect(page({ js: { va: true } }), technologies));
	assert.ok(!one.includes("Vercel Analytics"), "a global named va alone");
});

test("PostHog, Plausible and Ahrefs, from what each leaves when served from the site", () => {
	finds([
		{ name: "PostHog", page: { js: { _POSTHOG_REMOTE_CONFIG: true } } },
		{ name: "PostHog", page: { js: { __PosthogExtensions__: true } } },
		{
			name: "Plausible",
			page: { dom: { "[class*='plausible-event-name=']|": true } },
		},
		{
			name: "Ahrefs Web Analytics",
			page: { resources: ["https://analytics.ahrefs.com/analytics.js"] },
		},
	]);
	const found = names(
		detect(
			page({
				js: { posthogDocs: true },
				resources: ["https://ahrefs.com/blog/plausible-analytics/"],
			}),
			technologies,
		),
	);
	for (const name of ["PostHog", "Plausible", "Ahrefs Web Analytics"])
		assert.ok(!found.includes(name), name);
});

test("Pirsch, from its tracking script", () => {
	finds([
		{
			name: "Pirsch",
			page: { resources: ["https://api.pirsch.io/pirsch-extended.js"] },
		},
		{
			name: "Pirsch",
			page: { resources: ["https://api.pirsch.io/pirsch.js"] },
		},
	]);
	// Pirsch's own site
	const found = names(
		detect(
			page({
				resources: ["https://pirsch.io/static/img/favicon/favicon-32x32.png"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Pirsch"));
});

// found by counting the outside hosts the 10,000 crawled sites load files from
test("Marfeel, Siteimprove Analytics, LiveInternet, Echobox, Digital Analytics Program, Bizible, Baidu Tongji, Adobe Experience Platform Web SDK, Piano Analytics, Gemius, from their scripts and calls", () => {
	finds([
		{
			name: "Marfeel",
			page: {
				resources: ["https://sdk.mrf.io/statics/marfeel-sdk.es5.js?id=4604"],
			},
		},
		{
			name: "Siteimprove Analytics",
			page: {
				resources: [
					"https://siteimproveanalytics.com/js/siteanalyze_6114620.js",
				],
			},
		},
		{
			name: "LiveInternet",
			page: {
				resources: ["https://counter.yadro.ru/hit?t44.6;r;s1280*800*24"],
			},
		},
		{
			name: "Echobox",
			page: { resources: ["https://applets.ebxcdn.com/ebx.js"] },
		},
		{
			name: "Digital Analytics Program",
			page: {
				resources: [
					"https://dap.digitalgov.gov/Universal-Federated-Analytics-Min.js?agency=GSA",
				],
			},
		},
		{
			name: "Bizible",
			page: { resources: ["https://cdn.bizible.com/scripts/bizible.js"] },
		},
		{
			name: "Bizible",
			page: {
				resources: [
					"https://cdn.bizibly.com/u?_biz_u=5e2811179eb048b58a59cdaf299e09a3",
				],
			},
		},
		{
			name: "Baidu Tongji",
			page: {
				resources: [
					"https://hm.baidu.com/hm.js?c37800fabdf21cf4f786cb0d5f794f12",
				],
			},
		},
		{
			name: "Adobe Experience Platform Web SDK",
			page: {
				resources: [
					"https://edge.adobedc.net/ee/va6/v1/interact?configId=9d778c5d",
				],
			},
		},
		{
			name: "Adobe Experience Platform Web SDK",
			page: {
				resources: [
					"https://paloaltonetworks.data.adobedc.net/ee/va6/v1/interact?configId=f80836f8",
				],
			},
		},
		{
			name: "Piano Analytics",
			page: { resources: ["https://tag.aticdn.net/piano-analytics.js"] },
		},
		{
			name: "Piano Analytics",
			page: { resources: ["https://tag.aticdn.net/604513/smarttag.js"] },
		},
		{
			name: "Gemius",
			page: { resources: ["https://gahu.hit.gemius.pl/xgemius.js"] },
		},
		{
			name: "Gemius",
			page: { resources: ["https://spir.hit.gemius.pl/gemiuslib.js"] },
		},
	]);
});

test("Marfeel is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.marfeel.com/docs/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Marfeel"), found.join(", "));
});

test("Siteimprove Analytics is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.siteimprove.com/platform/analytics/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Siteimprove Analytics"), found.join(", "));
});

test("LiveInternet is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.liveinternet.ru/rating/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("LiveInternet"), found.join(", "));
});

test("Echobox is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.echobox.com/social"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Echobox"), found.join(", "));
});

test("Digital Analytics Program is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://digital.gov/guides/dap/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Digital Analytics Program"), found.join(", "));
});

test("Bizible is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: ["https://business.adobe.com/products/marketo/bizible.html"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Bizible"), found.join(", "));
});

test("Baidu Tongji is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://www.baidu.com/img/flexible/logo/pc/result.png",
					"https://hmcdn.baidu.com/static/tongji/plugins/UrlChangeTracker.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Baidu Tongji"), found.join(", "));
});

test("Adobe Experience Platform Web SDK is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://experienceleague.adobe.com/en/docs/experience-platform/web-sdk/home",
				],
			}),
			technologies,
		),
	);
	assert.ok(
		!found.includes("Adobe Experience Platform Web SDK"),
		found.join(", "),
	);
});

test("Piano Analytics is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://piano.io/product/analytics/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Piano Analytics"), found.join(", "));
});

test("Gemius is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://ls.hit.gemius.pl/lsget.html#dbg=1",
					"https://www.gemius.com/",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Gemius"), found.join(", "));
});

// a second batch from the same count of outside hosts
test("Clay, Salesloft, Vector, Slate, Branch, Common Room, Apollo.io, Dreamdata, from their scripts and calls", () => {
	finds([
		{
			name: "Clay",
			page: {
				resources: ["https://cdn.claydar.com/releases/latest/radar.min.js"],
			},
		},
		{
			name: "Salesloft",
			page: { resources: ["https://scout-cdn.salesloft.com/sl.js"] },
		},
		{ name: "Vector", page: { resources: ["https://cdn.vector.co/pixel.js"] } },
		{
			name: "Slate",
			page: { resources: ["https://mx.technolutions.net/ping?id=a1b2c3"] },
		},
		{
			name: "Branch",
			page: { resources: ["https://cdn.branch.io/branch-latest.min.js"] },
		},
		{
			name: "Common Room",
			page: {
				resources: [
					"https://cdn.cr-relay.com/v1/site/b4b021de-a595-4d20-a2ad-5f1ba1678b06/signals.js",
				],
			},
		},
		{
			name: "Apollo.io",
			page: {
				resources: [
					"https://assets.apollo.io/micro/website-tracker/tracker.iife.js",
				],
			},
		},
		{
			name: "Dreamdata",
			page: {
				resources: [
					"https://cdn.dreamdata.cloud/scripts/analytics/next/dreamdata.min.js",
				],
			},
		},
	]);
});

test("Clay is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://www.clay.com/blog"] }), technologies),
	);
	assert.ok(!found.includes("Clay"), found.join(", "));
});

test("Salesloft is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: ["https://www.salesloft.com/scripts/vidyard-tracking.js"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Salesloft"), found.join(", "));
});

test("Vector is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.vector.co/favicon.svg"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Vector"), found.join(", "));
});

test("Slate is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://technolutions.com/"] }), technologies),
	);
	assert.ok(!found.includes("Slate"), found.join(", "));
});

test("Branch is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://cdn.branch.io/static/styles.css"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Branch"), found.join(", "));
});

test("Common Room is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.commonroom.io/blog"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Common Room"), found.join(", "));
});

test("Apollo.io is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: ["https://www.apollo.io/_next/static/chunks/main.js"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Apollo.io"), found.join(", "));
});

test("Dreamdata is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://cdn.dreamdata.cloud/images/icon_192.png"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Dreamdata"), found.join(", "));
});

// a third batch from the same count of outside hosts
test("Oracle Eloqua, GfK, whos.amung.us, Top.Mail.Ru, Invoca, BrightEdge, Silktide, from their scripts and calls", () => {
	finds([
		{
			name: "Oracle Eloqua",
			page: { resources: ["https://img.en25.com/i/elqCfg.min.js"] },
		},
		{
			name: "Oracle Eloqua",
			page: { resources: ["https://s1234.t.eloqua.com/visitor/v200/svrGP"] },
		},
		{
			name: "GfK",
			page: { resources: ["https://es-config.sensic.net/s2s-web.js"] },
		},
		{
			name: "whos.amung.us",
			page: { resources: ["https://whos.amung.us/pingjs/?k=a3479d745c8c"] },
		},
		{
			name: "Top.Mail.Ru",
			page: { resources: ["https://top-fwz1.mail.ru/js/code.js"] },
		},
		{
			name: "Invoca",
			page: {
				resources: ["https://solutions.invocacdn.com/js/invoca-latest.min.js"],
			},
		},
		{
			name: "BrightEdge",
			page: {
				resources: [
					"https://cdn.bc0a.com/autopilot/f00000000319114/autopilot_sdk.js",
				],
			},
		},
		{
			name: "Silktide",
			page: {
				resources: [
					"https://analytics.silktide.com/8b1692856f73ab0806d885f48b376919.js",
				],
			},
		},
	]);
});

test("Oracle Eloqua is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://img06.en25.com/Web/OracleDyn/hero-bg.jpg"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Oracle Eloqua"), found.join(", "));
});

test("GfK is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://es-config.sensic.net/3pc.html"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("GfK"), found.join(", "));
});

test("whos.amung.us is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://whos.amung.us/stats/"] }), technologies),
	);
	assert.ok(!found.includes("whos.amung.us"), found.join(", "));
});

test("Top.Mail.Ru is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://privacy-cs.mail.ru/static/sync-loader.js"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Top.Mail.Ru"), found.join(", "));
});

test("Invoca is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://pnapi.invoca.net/3051/na.json"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Invoca"), found.join(", "));
});

test("BrightEdge is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://ixfd2-api.bc0a.com/api/ixf/1.0.0/get_capsule/f00000000319114/0668886200",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("BrightEdge"), found.join(", "));
});

test("Silktide is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://silktide.com/"] }), technologies),
	);
	assert.ok(!found.includes("Silktide"), found.join(", "));
});

// a fourth batch from the same count of outside hosts
test("AppsFlyer, Mediascope, DotMetrics, PathFactory, Smartocto, Knotch, from their scripts and calls", () => {
	finds([
		{
			name: "AppsFlyer",
			page: { resources: ["https://websdk.appsflyer.com/?st=banners&"] },
		},
		{
			name: "AppsFlyer",
			page: {
				resources: ["https://websdk.appsflyersdk.com/manifestLoader.v1.js"],
			},
		},
		{
			name: "Mediascope",
			page: { resources: ["https://www.tns-counter.ru/tcounter.js"] },
		},
		{
			name: "DotMetrics",
			page: {
				resources: ["https://uk-script.dotmetrics.net/door.js?id=11726"],
			},
		},
		{
			name: "PathFactory",
			page: {
				resources: [
					"https://cdn-app.pathfactory.com/production/jukebox-lite/current/jukebox.js",
				],
			},
		},
		{
			name: "Smartocto",
			page: { resources: ["https://tentacles.smartocto.com/ten/tentacle.js"] },
		},
		{
			name: "Knotch",
			page: {
				resources: ["https://www.knotch-cdn.com/ktag/latest/ktag.min.js"],
			},
		},
	]);
});

test("AppsFlyer is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://wa.onelink.me/v1/onelink"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("AppsFlyer"), found.join(", "));
});

test("Mediascope is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://mediascope.net/"] }), technologies),
	);
	assert.ok(!found.includes("Mediascope"), found.join(", "));
});

test("DotMetrics is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.dotmetrics.net/images/favicon.ico"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("DotMetrics"), found.join(", "));
});

test("PathFactory is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://www.pathfactory.com/"] }), technologies),
	);
	assert.ok(!found.includes("PathFactory"), found.join(", "));
});

test("Smartocto is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://smartocto.com/"] }), technologies),
	);
	assert.ok(!found.includes("Smartocto"), found.join(", "));
});

test("Knotch is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://www.knotch.com/"] }), technologies),
	);
	assert.ok(!found.includes("Knotch"), found.join(", "));
});

test("Adjust, from its tracker links and its SDK", () => {
	finds([
		{
			name: "Adjust",
			page: {
				dom: {
					"a[href*='app.adjust.com/'], a[href*='.adj.st/']|": true,
				},
			},
		},
		{ name: "Adjust", page: { js: { "Adjust.initSdk": true } } },
	]);
});

test("Adjust is not found from a link to its own site", () => {
	const found = names(
		detect(
			page({
				resources: ["https://www.adjust.com/wp-content/themes/adjust/app.js"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Adjust"), found.join(", "));
});
