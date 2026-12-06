import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("Swiper, from the class it adds to a carousel it starts", () => {
	const found = names(
		detect(
			page({
				dom: {
					".swiper-initialized, .swiper-container-initialized|": true,
				},
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Swiper"));
});

test("react-slick's .slick-initialized is neither Slick nor jQuery", () => {
	const found = names(
		detect(
			page({
				classes: ["slick-initialized"],
				html: '<div class="slick-slider slick-initialized">',
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Slick"), found.join(", "));
	assert.ok(!found.includes("jQuery"), found.join(", "));
});

test("Fancybox 4 onwards and PhotoSwipe 5, without jQuery", () => {
	const found = names(
		detect(
			page({
				js: { "Fancybox.version": "6.1.15" },
				script: scripts(
					"/*!\n  * PhotoSwipe Lightbox 5.4.4 - https://photoswipe.com\n  * (c) 2024",
				),
			}),
			technologies,
		),
	);
	assert.ok(found.includes("FancyBox 6.1.15"));
	assert.ok(found.includes("PhotoSwipe 5.4.4"));
	assert.ok(!found.includes("jQuery"));
});

test("carousels and widgets, from the markup and styles they leave", () => {
	const dom = Object.fromEntries(
		[
			"#lightboxOverlay + #lightbox .lb-outerContainer",
			".owl-carousel.owl-loaded, .owl-wrapper-outer",
			"select.select2-hidden-accessible",
			"a[data-pswp-width], .pswp .pswp__scroll-wrap",
			"[data-aos].aos-init",
			".flickity-enabled",
		].map((selector) => [`${selector}|`, true]),
	);
	const found = names(
		detect(
			page({
				dom,
				classes: ["animate__animated"],
				css: ".fancybox__container{direction:ltr}",
			}),
			technologies,
		),
	);
	for (const name of [
		"FancyBox",
		"Lightbox",
		"Owl Carousel",
		"Select2",
		"PhotoSwipe",
		"AOS",
		"Flickity",
		"Animate.css",
	]) {
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("SelectWoo, WooCommerce's fork of Select2, is not Select2", () => {
	const found = names(
		detect(
			page({
				js: {
					"jQuery.fn.jquery": "3.7.1",
					"jQuery.fn.selectWoo": true,
					"jQuery.fn.select2.defaults": true,
				},
				dom: { "select.select2-hidden-accessible|": true },
				script: scripts("/*!\n * SelectWoo 1.0.11\n"),
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Select2"));
});

test("Tom Select, SlimSelect and noUiSlider, from what they put on the elements they replace", () => {
	const on = (overrides) => names(detect(page(overrides), technologies));
	assert.ok(on({ domKey: ["tomselect"] }).includes("Tom Select"));
	assert.ok(
		on({ dom: { ".ts-wrapper > .ts-control|": true } }).includes("Tom Select"),
	);
	assert.ok(
		on({ dom: { ".ss-main[data-id^='ss-']|": true } }).includes("SlimSelect"),
	);
	assert.ok(on({ domKey: ["noUiSlider"] }).includes("noUiSlider"));
	assert.ok(
		on({ dom: { ".noUi-target > .noUi-base|": true } }).includes("noUiSlider"),
	);
	// a site's own classes of these names, with none of their structure
	const plain = on({ classes: ["ts-control", "ss-main", "noUi-target"] });
	for (const name of ["Tom Select", "SlimSelect", "noUiSlider"])
		assert.ok(!plain.includes(name), name);
});

test("Jetboost from its script on a Webflow site", () => {
	finds([
		{
			name: "Jetboost",
			page: { resources: ["https://cdn.jetboost.io/jetboost.js"] },
		},
	]);
	// a link to its site is not the script
	const found = names(
		detect(
			page({ resources: ["https://www.jetboost.io/pricing"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Jetboost"));
});

test("cmdk, from its code before a menu opens, and from a menu it draws", () => {
	// as linear.app and zed.dev ship it, minified
	const code = scripts(
		'var Ln=`[cmdk-group=""]`,Rn=`[cmdk-group-items=""]`,Vn=`cmdk-item-select`,Hn=`data-value`',
	);
	assert.ok(
		names(detect(page({ script: code }), technologies)).includes("cmdk"),
	);
	assert.ok(
		names(
			detect(page({ dom: { "[cmdk-root]|": true } }), technologies),
		).includes("cmdk"),
	);
});

test("Tailwind classes for cmdk's markup, and a page about it, are not cmdk", () => {
	// as ui.shadcn.com styles its menus: the classes name cmdk's attributes
	const styled = scripts(
		'className:"px-0! **:[[cmdk-group-heading]]:scroll-mt-16 **:[[cmdk-input]]:h-12"',
	);
	const found = names(
		detect(
			page({
				script: styled,
				html: "<p>A command menu built with cmdk fires cmdk-item-select.</p>",
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("cmdk"));
});

// found by counting the outside hosts the 10,000 crawled sites load files from
test("AddToAny, from their scripts and calls", () => {
	finds([
		{
			name: "AddToAny",
			page: { resources: ["https://static.addtoany.com/menu/page.js"] },
		},
		{
			name: "AddToAny",
			page: {
				resources: ["https://static.addtoany.com/menu/svg/icons.39.svg.js"],
			},
		},
	]);
});

test("AddToAny is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.addtoany.com/buttons/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("AddToAny"), found.join(", "));
});

// a third batch from the same count of outside hosts
test("ShareThis, VK Open API, Instagram Embed, from their scripts and calls", () => {
	finds([
		{
			name: "ShareThis",
			page: {
				resources: [
					"https://platform-api.sharethis.com/js/sharethis.js#property=5f2c&product=inline-share-buttons",
				],
			},
		},
		{
			name: "VK Open API",
			page: { resources: ["https://vk.com/js/api/openapi.js?168"] },
		},
		{
			name: "Instagram Embed",
			page: { resources: ["https://www.instagram.com/embed.js"] },
		},
	]);
});

test("ShareThis is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: ["https://count-server.sharethis.com/v2.0/get_counts"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("ShareThis"), found.join(", "));
});

test("VK Open API is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://vk.ru/js/lang0_0.js"] }), technologies),
	);
	assert.ok(!found.includes("VK Open API"), found.join(", "));
});

test("Instagram Embed is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.instagram.com/p/abc123/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Instagram Embed"), found.join(", "));
});
