import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("small libraries read their version from their global", () => {
	const found = names(
		detect(
			page({
				js: {
					"Alpine.version": "3.14.9",
					"htmx.version": "2.0.4",
					"gsap.version": "3.13.0",
				},
			}),
			technologies,
		),
	);
	assert.deepEqual(found.sort(), [
		"Alpine.js 3.14.9",
		"GSAP 3.13.0",
		"htmx 2.0.4",
	]);
});

test("an attribute alone does not claim Alpine.js or htmx", () => {
	const found = names(
		detect(
			page({ dom: { "[x-data]|": true }, attrPrefix: ["hx-"] }),
			technologies,
		),
	);
	assert.deepEqual(found, []);
});

test("an Adobe stack: AEM, Launch, React Aria, MobX, core-js and S3", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://account.adobe.com/etc.clientlibs/account/clientlibs/main.js",
					"https://assets.adobedtm.com/abc/launch-123.min.js",
				],
				js: {
					"_satellite.buildInfo.turbineVersion": "29.0.0",
					__mobxGlobals: true,
					"__core-js_shared__.versions.0.version": "3.46.0",
				},
				attrPrefix: ["data-react-aria-"],
				headers: { server: "AmazonS3" },
			}),
			technologies,
		),
	);
	assert.deepEqual(found.sort(), [
		"Adobe Experience Manager",
		"Adobe Launch",
		"Amazon S3",
		"Amazon Web Services",
		"MobX",
		"React",
		"React Aria",
		"core-js 3.46.0",
	]);
});

test("libraries, from the globals, classes and banners they leave", () => {
	const found = names(
		detect(
			page({
				js: {
					"jQuery.fn.jquery": "3.7.1",
					"jQuery.ui.version": "1.14.2",
					"jQuery.migrateVersion": "4.0.2",
					"jQuery.fn.slick": true,
					"Modernizr._version": "3.13.1",
					"lazySizes.cfg": true,
					"Popper.createPopper": true,
					"_.VERSION": "1.13.8",
					"moment.version": "2.31.0",
				},
				script: {
					[String.raw`Swiper (\d+\.\d+\.\d+)\s+\*\s+Most modern mobile touch slider/`]:
						"14.4.0",
					[String.raw`\/\*! lazysizes - v(\d+\.\d+\.\d+)/`]: "5.3.2",
					[String.raw`@popperjs\/core v(\d+\.\d+\.\d+)/`]: "2.11.8",
				},
				domKey: ["__k"],
			}),
			technologies,
		),
	);
	for (const name of [
		"jQuery UI 1.14.2",
		"jQuery Migrate 4.0.2",
		"Slick",
		"Swiper 14.4.0",
		"Modernizr 3.13.1",
		"LazySizes 5.3.2",
		"Popper 2.11.8",
		"Underscore.js 1.13.8",
		"Moment.js 2.31.0",
		"Preact",
	]) {
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("Lodash's _.VERSION is not Underscore.js", () => {
	const found = names(
		detect(
			page({
				js: {
					"_.VERSION": "4.17.21",
					"_.runInContext": true,
					"_.flatMapDeep": true,
				},
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Lodash 4.17.21"), found.join(", "));
	assert.ok(!found.some((name) => name.startsWith("Underscore.js")));
});

// GoDaddy's site builder ships a custom Lodash with neither runInContext
// nor flatMapDeep
test("a custom Lodash build is Lodash, not Underscore.js", () => {
	const found = names(
		detect(page({ js: { "_.VERSION": "4.17.5" } }), technologies),
	);
	assert.ok(found.includes("Lodash 4.17.5"), found.join(", "));
	assert.ok(!found.some((name) => name.startsWith("Underscore.js")));
});

test("the lazyloaded class alone is not LazySizes", () => {
	const found = names(detect(page({ classes: ["lazyloaded"] }), technologies));
	assert.ok(!found.includes("LazySizes"));
});

test("ten more libraries, from the globals and banners they leave", () => {
	const found = names(
		detect(
			page({
				js: {
					"jQuery.fn.jquery": "3.7.1",
					"jQuery.fancybox.version": "3.5.7",
					"lightbox.imageCountLabel": true,
					"jQuery.fn.owlCarousel": true,
					"Isotope.LayoutMode": true,
					"jQuery.fn.select2.defaults": true,
					PhotoSwipeUI_Default: true,
					"AOS.refreshHard": true,
					"Flickity.Cell": true,
					"Hammer.VERSION": "2.0.8",
				},
				script: scripts(
					"/*!\n * Lightbox v2.12.0\n * by Lokesh Dhakar",
					"/**\n * Owl Carousel v2.3.4\n * Copyright 2013-2018 David Deutsch",
					"/*!\n * Isotope PACKAGED v3.0.6\n *",
					"/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2 */",
					"/*! PhotoSwipe - v4.1.3 - 2019-01-08",
					"/*!\n * Flickity PACKAGED v3.0.0\n * Touch, responsive, flickable carousels",
				),
				css: "/*!\n * animate.css - https://animate.style/\n * Version - 4.1.1\n",
			}),
			technologies,
		),
	);
	for (const name of [
		"FancyBox 3.5.7",
		"Lightbox 2.12.0",
		"Owl Carousel 2.3.4",
		"Isotope 3.0.6",
		"Select2 4.1.0",
		"Animate.css 4.1.1",
		"PhotoSwipe 4.1.3",
		"AOS",
		"Flickity 3.0.0",
		"Hammer.js 2.0.8",
	]) {
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("Motion, GSAP and web-vitals, from what they keep on window once bundled", () => {
	const on = (overrides) => names(detect(page(overrides), technologies));
	assert.ok(on({ js: { MotionIsMounted: true } }).includes("Motion"));
	assert.ok(on({ js: { "gsapVersions.0": "3.12.5" } }).includes("GSAP 3.12.5"));
	assert.ok(on({ js: { "webVitals.onLCP": true } }).includes("web-vitals"));
	assert.ok(
		on({
			resources: ["https://unpkg.com/web-vitals@4.2.4/dist/web-vitals.iife.js"],
		}).includes("web-vitals 4.2.4"),
	);
	// a page with neither, its own animation code named alike
	const plain = on({ js: { motionConfig: true, webVitalsReport: true } });
	for (const name of ["Motion", "GSAP", "web-vitals"])
		assert.ok(!plain.some((found) => found.startsWith(name)), name);
});

test("charts, dates, animation and streams, from their globals and the keys they write", () => {
	const on = (overrides) => names(detect(page(overrides), technologies));
	const cases = [
		[{ js: { "dayjs.extend": true } }, "Day.js"],
		[
			{
				resources: ["https://cdn.jsdelivr.net/npm/dayjs@1.11.13/dayjs.min.js"],
			},
			"Day.js 1.11.13",
		],
		[{ script: scripts('const k="$isDayjsObject",p=function(e){') }, "Day.js"],
		[{ js: { "d3.version": "7.9.0", "d3.select": true } }, "D3.js 7.9.0"],
		[{ js: { "d3.select": true } }, "D3.js"],
		[{ js: { "Chart.version": "4.4.1" } }, "Chart.js 4.4.1"],
		[{ domKey: ["$chartjs"] }, "Chart.js"],
		[{ js: { "AnimeJS.0.version": "4.5.0" } }, "Anime.js 4.5.0"],
		[{ js: { "anime.version": "3.2.2" } }, "Anime.js 3.2.2"],
		[
			{
				script: scripts(
					"(this),this.name=`ObjectUnsubscribedError`,this.message=`object unsubscribed`})",
				),
			},
			"RxJS",
		],
		[{ js: { "tippy.version": "6.3.7" } }, "Tippy.js 6.3.7"],
		[{ domKey: ["_tippy"] }, "Tippy.js"],
		[{ domKey: ["_flatpickr"] }, "Flatpickr"],
		[{ dom: { ".flatpickr-calendar|": true } }, "Flatpickr"],
		[{ js: { "Choices.version": "11.2.4" } }, "Choices.js 11.2.4"],
		[{ dom: { ".choices[data-type] > .choices__inner|": true } }, "Choices.js"],
		[{ js: { "Sortable.version": "1.15.6" } }, "SortableJS 1.15.6"],
		[{ domKey: ["Sortable1"] }, "SortableJS"],
		[{ js: { "Dropzone.version": "6.0.0-beta.2" } }, "Dropzone 6.0.0-beta.2"],
		[{ domKey: ["dropzone"] }, "Dropzone"],
	];
	for (const [overrides, name] of /** @type {[object, string][]} */ (cases))
		assert.ok(
			on(overrides).includes(name),
			`${name} from ${JSON.stringify(overrides)}`,
		);
});

test("look-alikes of these libraries are not them", () => {
	const found = names(
		detect(
			page({
				js: { d3: true, dayjsLocale: true, Chart: true },
				// a site's own error with the same words, and docs that name them
				script: scripts(
					'throw new Error("object unsubscribed")',
					'const link="https://day.js.org/docs/en/plugin/plugin"',
				),
				classes: ["dropzone", "choices"],
			}),
			technologies,
		),
	);
	for (const name of [
		"Day.js",
		"D3.js",
		"Chart.js",
		"RxJS",
		"Dropzone",
		"Choices.js",
		"SortableJS",
	])
		assert.ok(!found.some((one) => one.startsWith(name)), name);
});

test("KaTeX from its own stylesheet, not a site's styles for its output", () => {
	const found = (css) => names(detect(page({ css }), technologies));
	assert.ok(
		found(
			"@font-face{font-display:block;font-family:KaTeX_AMS;font-style:normal}",
		).includes("KaTeX"),
	);
	assert.ok(
		found(
			'.katex{font:normal 1.21em KaTeX_Main,"Times New Roman",serif}',
		).includes("KaTeX"),
	);
	// lovable.dev styles KaTeX's output in its chat, with no KaTeX on the page
	assert.ok(
		!found(
			".prose-chat .katex-display{overscroll-behavior-x:contain}",
		).includes("KaTeX"),
	);
});

test("Polyfill.io from its path, on a site's own copy too, and its banner", () => {
	finds([
		{
			name: "Polyfill.io",
			page: {
				resources: [
					"https://assets.guim.co.uk/polyfill.io/v3/polyfill.min.js?rum=0&features=es6",
				],
			},
		},
		{
			name: "Polyfill.io",
			version: "3.111.0",
			page: {
				script: scripts(
					"/*\n * Polyfill service v3.111.0\n * Disable minification (remove `.min` from URL path) for more info */",
				),
			},
		},
	]);
	// a file of a site's own polyfills is not the service
	const found = names(
		detect(
			page({ resources: ["https://example.com/js/polyfill.min.js"] }),
			technologies,
		),
	);
	assert.ok(!found.some((name) => name.startsWith("Polyfill.io")));
});
