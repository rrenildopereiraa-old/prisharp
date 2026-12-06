import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("Google Tag Manager and CloudFront, from what they load and send", () => {
	const found = names(
		detect(
			page({
				resources: ["https://www.googletagmanager.com/gtm.js?id=GTM-ABC123"],
				headers: {
					"x-amz-cf-id": "abc==",
					via: "1.1 abc.cloudfront.net (CloudFront)",
				},
			}),
			technologies,
		),
	);
	assert.deepEqual(found.sort(), [
		"Amazon CloudFront",
		"Amazon Web Services",
		"Google Tag Manager",
	]);
});

test("ad tags and pixels, from their loaders and the queues they read", () => {
	finds([
		{
			name: "Taboola",
			page: {
				resources: [
					"https://cdn.taboola.com/libtrc/foxcorp1-foxnews/loader.js",
				],
			},
		},
		{
			name: "Taboola",
			page: {
				resources: ["https://cdn.taboola.com/libtrc/unip/1814224/tfa.js"],
			},
		},
		{
			name: "Criteo",
			page: { resources: ["https://static.criteo.net/js/ld/ld.js"] },
		},
		{
			name: "Criteo",
			page: { resources: ["https://dynamic.criteo.com/js/ld/ld.js?a=8463"] },
		},
		{ name: "Criteo", page: { js: { criteo_q: true } } },
		{
			name: "Microsoft Advertising",
			page: { resources: ["https://bat.bing.com/bat.js"] },
		},
		{ name: "Microsoft Advertising", page: { js: { uetq: true } } },
		{
			name: "Google Ads",
			page: {
				resources: [
					"https://googleads.g.doubleclick.net/pagead/viewthroughconversion/437246511/?random=1795973535195&cv=11",
				],
			},
		},
		{
			name: "Pinterest Tag",
			page: { resources: ["https://s.pinimg.com/ct/core.js"] },
		},
		{ name: "Pinterest Tag", page: { js: { pintrk: true } } },
		{
			name: "Snap Pixel",
			page: { resources: ["https://sc-static.net/scevent.min.js"] },
		},
		{ name: "Snap Pixel", page: { js: { snaptr: true } } },
		{
			name: "Reddit Pixel",
			page: { resources: ["https://www.redditstatic.com/ads/pixel.js"] },
		},
		{
			name: "Permutive",
			page: {
				resources: [
					"https://5d79bce7-5d2b-427e-a6c4-b89b6c7bf048.edge.permutive.app/4cff3edf-5ca9-48ce-a414-44c408710d4f-web.js",
				],
			},
		},
		{
			name: "impact.com",
			page: {
				resources: [
					"https://d.impactradius-event.com/A119822-1eb0-43de-95fe-3053aaab3d711.js",
				],
			},
		},
		{
			name: "Comscore",
			page: {
				resources: ["https://sb.scorecardresearch.com/cs/10476312/beacon.js"],
			},
		},
		{
			name: "Comscore",
			page: {
				resources: [
					"https://sb.scorecardresearch.com/b?c1=2&c2=3005086&c7=https%3A%2F%2Fwww.cbsnews.com%2F",
				],
			},
		},
		{
			name: "Attentive",
			page: { resources: ["https://cdn.attn.tv/casper/dtag.js"] },
		},
		{
			name: "Affirm",
			page: { resources: ["https://cdn1.affirm.com/js/v2/affirm.js"] },
		},
	]);
});

// An ad auction on any site calls these to match its visitors, so a site
// that only runs one doesn't use them.
test("an ad auction's syncs are not the tools they sync with", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://display.bidder.taboola.com/OpenRTB/TaboolaHB/auction?publisher=1853694",
					"https://gum.criteo.com/syncframe?origin=publishertagids&topUrl=www.cbsnews.com",
					"https://ssp-sync.criteo.com/user-sync/redirect?profile=342",
					"https://b1sync.outbrain.com/usersync/gumgum/?puid=u_7fdf8907",
				],
			}),
			technologies,
		),
	);
	for (const name of ["Taboola", "Criteo"]) {
		assert.ok(!found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("a Reddit global alone is not Reddit Pixel", () => {
	const found = names(detect(page({ js: { rdt: true } }), technologies));
	assert.ok(!found.includes("Reddit Pixel"));
});

test("the syncs an ad auction calls are not Outbrain or Quantcast", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://sync.outbrain.com/cookie-sync?p=criteo&uid=k-z5H3ydv2NE2LwlXDNVFPEpEnEdrzimf7CF0M5g",
					"https://b1sync.outbrain.com/usersync/triplelift/?gdpr=0",
					"https://cms.quantserve.com/pixel/p-FyWrHAMskJyru.gif?idmatch=0",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Outbrain"), found.join(", "));
	assert.ok(!found.includes("Quantcast"), found.join(", "));
});

test("ad tags, audience data and paywalls on publishers' sites", () => {
	const r = (name, url, version) => ({
		name,
		version,
		page: { resources: [url] },
	});
	finds([
		r("Cxense", "https://cdn.cxense.com/cx.cce.js"),
		{ name: "Cxense", page: { js: { "cX.callQueue": true } } },
		r(
			"mParticle",
			"https://jssdkcdns.mparticle.com/js/v2/65ea0b28a73c4c4abd08599774d30799/mparticle.js",
		),
		r(
			"Nielsen",
			"https://cdn-gl.imrworldwide.com/conf/P1EE9F6D5-5EA5-4638-88C3-E1861386E4FE.js",
		),
		{ name: "Nielsen", page: { js: { NOLBUNDLE: true } } },
		r(
			"DoubleVerify",
			"https://pub.doubleverify.com/dvtag/29028254/DV1298722/pub.js",
		),
		r("Integral Ad Science", "https://static.adsafeprotected.com/iasPET.1.js"),
		r(
			"Confiant",
			"https://cdn.confiant-integrations.net/GfBGK_P3Adzw1hvTTkQjebew6Z4/gpt_and_prebid/config.js",
		),
		r(
			"LiveRamp",
			"https://ats-wrapper.privacymanager.io/ats-modules/203e3874-5877-45ec-a8d4-5beaa84bab40/ats.js",
		),
		r(
			"LiveRamp",
			"https://launchpad-wrapper.privacymanager.io/0d9544c1-e3df-40e3-9e69-f6a687c30eeb/launchpad-liveramp.js",
		),
		r("Magnite", "https://micro.rubiconproject.com/prebid/dynamic/10306.js"),
		r("Blockthrough", "https://btloader.com/tag?o=6315858775244800&upapi=true"),
		r("Ad Lightning", "https://tagan.adlightning.com/buzzfeed/op.js"),
		r(
			"Raptive",
			"https://ads.adthrive.com/sites/5531445f4f3ba0833a7842a4/ads.min.js?referrer=https%3A%2F%2Fpinchofyum.com%2F",
		),
		r(
			"Mediavine",
			"https://scripts.mediavine.com/tags/kristines-kitchen.js?ver=7.1.5",
		),
		r("Ezoic", "https://www.ezojs.com/ezoic/sa.min.js"),
		r("Freestar", "https://a.pub.network/inquirer-com/pubfig.min.js"),
		r("Piano", "https://cdn.tinypass.com/api/tinypass.min.js"),
		r("Piano", "https://cdn.newsweek.com/api/tinypass.min.js"),
		r(
			"Zephr",
			"https://assets.zephr.com/zephr-browser/1.9.1/zephr-browser.umd.js",
			"1.9.1",
		),
		r("Poool", "https://assets.poool.fr/engage.min.js"),
		r(
			"Ketch",
			"https://cdn.ketchjs.com/ketchtag/stable/v2.12/ketch-sdk.js",
			"2.12",
		),
		r("Wunderkind", "https://tag.bounceexchange.com/2825/i.js"),
		r("Wunderkind", "https://tag.wknd.ai/6764/i.js"),
	]);
});

test("ad auctions alone show none of the tools that bid in them", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://fastlane.rubiconproject.com/a/api/fastlane.json?account_id=11850",
					"https://pbs-cs.openwebmp.com/pbs-iframe?gdpr=",
					"https://ssp.disqus.com/bid/prebid?sid=693",
					"https://pixel.adsafeprotected.com/services/pub?anId=926268",
					"https://api.rlcdn.com/api/identity/envelope?pid=13258",
					"https://exchange.mediavine.com/usersync/push?partner=criteo",
					"https://boards.greenhouse.io/",
				],
			}),
			technologies,
		),
	);
	for (const name of [
		"Magnite",
		"OpenWeb",
		"Disqus",
		"Integral Ad Science",
		"LiveRamp",
		"Mediavine",
		"Greenhouse",
	]) {
		assert.ok(!found.includes(name), name);
	}
});

test("technologies found by the head-to-head, from the traces the sites left", () => {
	const r = (name, url, version) => ({
		name,
		version,
		page: { resources: [url] },
	});
	const js = (name, path, value = true, version) => ({
		name,
		version,
		page: { js: { [path]: value } },
	});
	const header = (name, key, value) => ({
		name,
		page: { headers: { [key]: value } },
	});
	finds([
		r("Instant.page", "https://instant.page/5.2.0", "5.2.0"),
		js("RequireJS", "requirejs.version", "2.3.6", "2.3.6"),
		js("Twemoji", "twemoji.parse"),
		{ name: "Goober", page: { dom: { "style#_goober|": true } } },
		header("Google Cloud", "via", "1.1 google, 1.1 varnish"),
		header("Google Cloud", "x-goog-generation", "1796000238184629"),
		header(
			"WordPress VIP",
			"x-powered-by",
			"WordPress VIP <https://wpvip.com>",
		),
		js("Pusher", "Pusher.VERSION", "8.4.0", "8.4.0"),
		r(
			"Global-e",
			"https://crossborder-integration.global-e.com/resources/js/app?shop=x",
		),
		r("Treasure Data", "https://cdn.treasuredata.com/sdk/4.1/td.min.js"),
		r("Naver Analytics", "https://wcs.naver.net/wcslog.js"),
		js("Statsig", "__STATSIG__"),
		r(
			"AB Tasty",
			"https://try.abtasty.com/7d655db3779c4ddeb8db201448618389.js",
		),
		r("Intellimize", "https://cdn.intellimize.co/snippet/117761985.js"),
		js("Boomerang", "BOOMR.version", "1.815.60", "1.815.60"),
		r("OpenAI Ads", "https://bzrcdn.openai.com/sdk/oaiq.min.js"),
		r("The Trade Desk", "https://js.adsrvr.org/up_loader.1.1.0.js"),
		r(
			"Campaign Manager 360",
			"https://12716976.fls.doubleclick.net/activityi;src=12716976;type=visit",
		),
		r(
			"Campaign Manager 360",
			"https://www.googletagmanager.com/gtag/js?id=DC-12275089&cx=c",
		),
		r("Rakuten Advertising", "https://tag.rmp.rakuten.com/123214.ct.js"),
		r("33Across", "https://cdn-ima.33across.com/ima.js"),
		r(
			"Concert",
			"https://cdn.concert.io/lib/concert-ads/v2-latest/concert_ads.js",
		),
		r(
			"Rokt",
			"https://apps.rokt.com/integrations/referral-tag/referral-tag.js",
		),
		r(
			"Skimlinks",
			"https://s.skimresources.com/js/100099X1555751.skimlinks.js",
		),
		r("FirstPromoter", "https://cdn.firstpromoter.com/fpr.js"),
		r("PartnerStack", "https://snippet.growsumo.com/growsumo.min.js"),
		r("StackAdapt", "https://tags.srv.stackadapt.com/events.js"),
		r("Cloudflare Zaraz", "https://example.com/cdn-cgi/zaraz/s.js?z=abc"),
		r(
			"Firework",
			"https://fireworkapi1.com/embed/v2/embedded_components?path=%2F",
		),
		js("Kasada", "KPSDK"),
		r("HUMAN", "https://client.px-cloud.net/PXz2KODxPc/main.min.js"),
		r(
			"Forter",
			"https://3fdbc400153f.cdn4.forter.com/sn/3fdbc400153f/script.js",
		),
		js("Sift", "_sift"),
		r(
			"Transcend",
			"https://transcend-cdn.com/cm/a36a42ad-3a71-444f-9e8a-b19950129dc6/airgap.js",
		),
		r("Sailthru", "https://ak.sail-horizon.com/spm/spm.v1.min.js"),
	]);
	// Akamai mPulse runs on Boomerang
	const mpulse = names(
		detect(
			page({ resources: ["https://s.go-mpulse.net/boomerang/ABC-123"] }),
			technologies,
		),
	);
	assert.ok(mpulse.includes("Boomerang"), mpulse.join(", "));
});

test("an ad exchange seen only bidding, or a site's own Via, shows none of these", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://direct.adsrvr.org/bid/bidder/condenast",
					"https://lexicon.33across.com/v1/envelope?pid=1&src=pbjs",
					"https://web-banner.ads.aps.amazon-adsystem.com/e/dtb/bid",
				],
				headers: { via: "1.1 varnish" },
			}),
			technologies,
		),
	);
	for (const name of ["The Trade Desk", "33Across", "Google Cloud"]) {
		assert.ok(!found.includes(name), name);
	}
});

test("Google AdSense, from the script its ad units load", () => {
	finds([
		{
			name: "Google AdSense",
			page: {
				resources: [
					"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1&fcd=true",
				],
			},
		},
		{ name: "Google AdSense", page: { js: { "adsbygoogle.loaded": true } } },
	]);
	// Google's ad tags load other files from the same host
	const found = names(
		detect(
			page({
				resources: [
					"https://pagead2.googlesyndication.com/pagead/managed/js/gpt/m202511200101/pubads_impl.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Google AdSense"));
});

test("Pusher from pusher-js bundled into a site's code, with its version", () => {
	finds([
		{
			name: "Pusher",
			version: "7.0.3",
			page: {
				script: scripts(
					't=new s("_pusher_script_","Pusher.ScriptReceivers"),u="7.0.3",v=function(){}',
				),
			},
		},
	]);
	// a page that allows Pusher's servers in its security policy is not using it
	const found = names(
		detect(
			page({
				headers: {
					"content-security-policy": "connect-src wss://*.pusher.com/",
				},
			}),
			technologies,
		),
	);
	assert.ok(!found.some((name) => name.startsWith("Pusher")));
});

// techcrunch.com and theverge.com load Admiral's tag from domains of its own
// that change from site to site
test("Admiral from the settings its tag carries", () => {
	finds([
		{ name: "Admiral", page: { js: { "admiral.loaded": true } } },
		{
			name: "Admiral",
			page: {
				script: scripts(
					'var l={h:"admiral",k:"A-658C707C6C03DDDF8531B67E-1",P:"QS02NThDNzA3"}',
				),
			},
		},
	]);
	// a word in a list of brands is not the tag
	const found = names(
		detect(
			page({
				script: scripts('e.os(e.s,1,["admiral","asko",5246,"electrolux"])'),
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Admiral"));
});

// found by counting the outside hosts the 10,000 crawled sites load files from
test("Lotame, Spotify Pixel, Yahoo Ads, Yahoo! JAPAN Ads, Brandmetrics, Quora Pixel, MNTN, from their scripts and calls", () => {
	finds([
		{
			name: "Lotame",
			page: {
				resources: ["https://tags.crwdcntrl.net/lt/c/16576/sync.min.js"],
			},
		},
		{
			name: "Spotify Pixel",
			page: { resources: ["https://pixel.byspotify.com/ping.min.js"] },
		},
		{
			name: "Spotify Pixel",
			page: {
				resources: [
					"https://pixels.spotify.com/v1/config/74aa860be1ac479f9c2bd8452c61217d",
				],
			},
		},
		{
			name: "Yahoo Ads",
			page: { resources: ["https://s.yimg.com/wi/ytc.js"] },
		},
		{
			name: "Yahoo! JAPAN Ads",
			page: { resources: ["https://s.yimg.jp/images/listing/tool/cv/ytag.js"] },
		},
		{
			name: "Yahoo! JAPAN Ads",
			page: { resources: ["https://yads.c.yimg.jp/js/yads-async.js"] },
		},
		{
			name: "Brandmetrics",
			page: {
				resources: [
					"https://cdn.brandmetrics.com/tag/7448fa50-d658-48ce-a6d6-549fa49981d7/20_minuten.js",
				],
			},
		},
		{
			name: "Quora Pixel",
			page: { resources: ["https://a.quora.com/qevents.js"] },
		},
		{
			name: "Quora Pixel",
			page: {
				resources: [
					"https://q.quora.com/_/ad/8589b2fa8c6a41b3a7b07aaf5c6c8ea1/pixel?j=1",
				],
			},
		},
		{
			name: "MNTN",
			page: {
				resources: ["https://dx.mountain.com/spx?dxver=4.0.0&shaid=42327"],
			},
		},
	]);
});

test("Lotame is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://bcp.crwdcntrl.net/6/map?xcid=16576",
					"https://www.lotame.com/panorama-id/",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Lotame"), found.join(", "));
});

test("Spotify Pixel is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://open.spotify.com/embed/track/4uLU6hMCjMI75M1A2tKUQC",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Spotify Pixel"), found.join(", "));
});

test("Yahoo Ads is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://s.yimg.com/cv/apiv2/default/icons/favicon_y19_32x32.ico",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Yahoo Ads"), found.join(", "));
});

test("Yahoo! JAPAN Ads is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: ["https://s.yimg.jp/images/top/sp2/cmn/logo-ns-131205.png"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Yahoo! JAPAN Ads"), found.join(", "));
});

test("Brandmetrics is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.brandmetrics.com/insights"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Brandmetrics"), found.join(", "));
});

test("Quora Pixel is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.quora.com/What-is-a-pixel"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Quora Pixel"), found.join(", "));
});

test("MNTN is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://mountain.com/blog/"] }), technologies),
	);
	assert.ok(!found.includes("MNTN"), found.join(", "));
});

// a second batch from the same count of outside hosts
test("ExoClick, Pubstack, TechTarget, Podscribe, AdRoll, LINE Tag, Adnami, Influ2, from their scripts and calls", () => {
	finds([
		{
			name: "ExoClick",
			page: { resources: ["https://a.magsrv.com/ad-provider.js"] },
		},
		{
			name: "ExoClick",
			page: { resources: ["https://a.pemsrv.com/popunder1000.js"] },
		},
		{
			name: "Pubstack",
			page: {
				resources: [
					"https://boot.pbstck.com/v1/tag/f0b7ab5f-140d-42a6-9fbb-821a457e7834",
				],
			},
		},
		{
			name: "TechTarget",
			page: { resources: ["https://trk.techtarget.com/tracking.js"] },
		},
		{
			name: "Podscribe",
			page: { resources: ["https://cdn.pdst.fm/ping.min.js"] },
		},
		{
			name: "AdRoll",
			page: { resources: ["https://s.adroll.com/j/roundtrip.js"] },
		},
		{
			name: "LINE Tag",
			page: {
				resources: [
					"https://d.line-scdn.net/n/line_tag/public/release/v1/lt.js",
				],
			},
		},
		{
			name: "Adnami",
			page: {
				resources: ["https://macro.adnami.io/macro/gen/adsm.macro.rmb.js"],
			},
		},
		{
			name: "Influ2",
			page: {
				resources: [
					"https://www.influ2.com/tracker?clid=5d736746-debc-4867-a81c-13c9b5eaf09e",
				],
			},
		},
	]);
});

test("ExoClick is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.exoclick.com/advertisers/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("ExoClick"), found.join(", "));
});

test("Pubstack is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://www.pubstack.io/blog"] }), technologies),
	);
	assert.ok(!found.includes("Pubstack"), found.join(", "));
});

test("TechTarget is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.techtarget.com/favicon.ico"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("TechTarget"), found.join(", "));
});

test("Podscribe is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://podscribe.com/blog"] }), technologies),
	);
	assert.ok(!found.includes("Podscribe"), found.join(", "));
});

test("AdRoll is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://d.adroll.com/cm/eyeota/out"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("AdRoll"), found.join(", "));
});

test("LINE Tag is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://static.line-scdn.net/liff/edge/2/sdk.js"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("LINE Tag"), found.join(", "));
});

test("Adnami is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.adnami.io/formats"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Adnami"), found.join(", "));
});

test("Influ2 is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://www.influ2.com/blog"] }), technologies),
	);
	assert.ok(!found.includes("Influ2"), found.join(", "));
});

// a third batch from the same count of outside hosts
test("GeoEdge, Awin, tvScientific, Browsi, Playwire, Skai, from their scripts and calls", () => {
	finds([
		{
			name: "GeoEdge",
			page: {
				resources: [
					"https://rumcdn.geoedge.be/9a6fad8b-677d-4f6f-b7b8-019a22603403/grumi-ip.js",
				],
			},
		},
		{ name: "Awin", page: { resources: ["https://www.dwin1.com/17823.js"] } },
		{
			name: "tvScientific",
			page: {
				resources: [
					"https://tvspix.com/t.png?&t=1796090535417&l=tvscientific-pix-o-8ff63cf6",
				],
			},
		},
		{
			name: "Browsi",
			page: {
				resources: ["https://cdn.browsiprod.com/bootstrap/bootstrap.js"],
			},
		},
		{
			name: "Playwire",
			page: {
				resources: [
					"https://config.playwire.com/1024309/v2/websites/72721/styles.css",
				],
			},
		},
		{
			name: "Skai",
			page: {
				resources: [
					"https://resources.xg4ken.com/js/v2/ktag.js?tid=KT-N42DA-3EC",
				],
			},
		},
	]);
});

test("GeoEdge is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://wrappers.geoedge.be/wrapper.html"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("GeoEdge"), found.join(", "));
});

test("Awin is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.awin.com/gb/how-it-works"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Awin"), found.join(", "));
});

test("tvScientific is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.tvscientific.com/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("tvScientific"), found.join(", "));
});

test("Browsi is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://cdn.browsiprod.com/web-vitals/web-vitals-4.2.4.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Browsi"), found.join(", "));
});

test("Playwire is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://config.playwire.com/audience_segments/config.json",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Playwire"), found.join(", "));
});

test("Skai is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://skai.io/"] }), technologies),
	);
	assert.ok(!found.includes("Skai"), found.join(", "));
});

// a fourth batch from the same count of outside hosts
test("Assertive Yield, MicroAd, FLUX, Trackonomics, Nativo, Clickagy, iSpot.tv, AppLovin, SmartNews Ads, Simpli.fi, from their scripts and calls", () => {
	finds([
		{
			name: "Assertive Yield",
			page: { resources: ["https://event.ay.delivery/pageview"] },
		},
		{
			name: "MicroAd",
			page: { resources: ["https://cdn.microad.jp/js/track.js"] },
		},
		{
			name: "MicroAd",
			page: {
				resources: ["https://cdn.microad.jp/compass/compass2.js?v=1.20.4"],
			},
		},
		{
			name: "FLUX",
			page: {
				resources: ["https://flux-cdn.com/client/gmo/flux_pointtown_AS.min.js"],
			},
		},
		{
			name: "Trackonomics",
			page: {
				resources: [
					"https://cdn-magiclinks.trackonomics.net/client/static/v2/condenast_eujdmc753_arstechnica.js",
				],
			},
		},
		{ name: "Nativo", page: { resources: ["https://s.ntv.io/serve/load.js"] } },
		{
			name: "Clickagy",
			page: {
				resources: ["https://tags.clickagy.com/data.js?rnd=62fe5c0e6ad96"],
			},
		},
		{
			name: "iSpot.tv",
			page: {
				resources: ["https://pt.ispot.tv/v2/TC-3681-1.gif?app=web&type=visit"],
			},
		},
		{ name: "AppLovin", page: { resources: ["https://s.axon.ai/pixel.js"] } },
		{
			name: "SmartNews Ads",
			page: { resources: ["https://cdn.smartnews-ads.com/i/pixel.js"] },
		},
		{
			name: "Simpli.fi",
			page: {
				resources: [
					"https://tag.simpli.fi/sifitag/a2199230-2230-4af5-9652-7887d49e9efc",
				],
			},
		},
	]);
});

test("Assertive Yield is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://pbs-us-east.ay.delivery/openrtb2/auction"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Assertive Yield"), found.join(", "));
});

test("MicroAd is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://s-rtb-pb.send.microad.jp/prebid"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("MicroAd"), found.join(", "));
});

test("FLUX is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://flux.jp/"] }), technologies),
	);
	assert.ok(!found.includes("FLUX"), found.join(", "));
});

test("Trackonomics is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.trackonomics.net/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Trackonomics"), found.join(", "));
});

test("Nativo is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://exchange.postrelease.com/prebid"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Nativo"), found.join(", "));
});

test("Clickagy is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://hemsync.clickagy.com/external/hasHashes"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Clickagy"), found.join(", "));
});

test("iSpot.tv is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.ispot.tv/manifest.json"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("iSpot.tv"), found.join(", "));
});

test("AppLovin is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://cms-assets.axon.ai/fonts/font.woff2"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("AppLovin"), found.join(", "));
});

test("SmartNews Ads is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://ads.smartnews.com/"] }), technologies),
	);
	assert.ok(!found.includes("SmartNews Ads"), found.join(", "));
});

test("Simpli.fi is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://i.simpli.fi/dpx"] }), technologies),
	);
	assert.ok(!found.includes("Simpli.fi"), found.join(", "));
});

// from the fourth batch of the same count of outside hosts
test("Sophi, from its script", () => {
	finds([
		{
			name: "Sophi",
			page: {
				resources: [
					"https://cdn.sophi.io/assets/demeter/1/stable/2912300655.js",
				],
			},
		},
	]);
});

test("Sophi is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://www.sophi.io/"] }), technologies),
	);
	assert.ok(!found.includes("Sophi"), found.join(", "));
});

test("Criteo, from the ids it shares through Google Ad Manager", () => {
	finds([
		{
			name: "Criteo",
			page: {
				resources: ["https://static.criteo.net/js/ld/publishertag.ids.js"],
			},
		},
	]);
});
