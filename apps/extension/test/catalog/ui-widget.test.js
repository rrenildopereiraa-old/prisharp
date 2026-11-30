import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { names, page, scripts } from "../helpers.js";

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
