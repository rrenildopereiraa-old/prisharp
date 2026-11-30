import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

test("WordPress plugins, from their folders and what they write", () => {
	finds([
		{
			name: "Elementor",
			version: "4.4.1",
			page: {
				resources: [
					"https://elementor.com/wp-content/plugins/elementor/assets/css/frontend.min.css?ver=4.4.1",
				],
			},
		},
		{ name: "Elementor", page: { dom: { "[data-elementor-type]|": true } } },
		{ name: "Elementor", page: { js: { elementorFrontend: true } } },
		{
			name: "Yoast SEO",
			version: "28.8",
			page: {
				html: "<head><!-- This site is optimized with the Yoast SEO plugin v28.8 - https://yoast.com/product/yoast-seo-wordpress/ --></head>",
			},
		},
		{
			name: "Yoast SEO",
			page: { dom: { "script.yoast-schema-graph|": true } },
		},
		{
			name: "Rank Math",
			page: {
				html: "<head><!-- Search Engine Optimization by Rank Math PRO - https://rankmath.com/ --></head>",
			},
		},
		{
			name: "Rank Math",
			page: {
				dom: { "script.rank-math-schema, script.rank-math-schema-pro|": true },
			},
		},
		{
			name: "All in One SEO",
			version: "5.0.5",
			page: {
				meta: { generator: "All in One SEO Pro (AIOSEO) 5.0.5" },
			},
		},
		{
			name: "All in One SEO",
			version: "5.0.5",
			page: {
				html: "<head><!-- All in One SEO Pro 5.0.5 - aioseo.com --></head>",
			},
		},
		{
			name: "Contact Form 7",
			version: "6.2.6",
			page: {
				resources: [
					"https://contactform7.com/wp-content/plugins/contact-form-7/includes/css/styles.css?ver=6.2.6",
				],
			},
		},
		{
			name: "WP Rocket",
			page: {
				resources: [
					"https://rankmath.com/wp-content/plugins/wp-rocket/assets/js/lazyload/17.8.3/lazyload.min.js",
				],
			},
		},
		{
			name: "WP Rocket",
			page: {
				dom: {
					"script[type='rocketlazyloadscript'], [data-rocket-src], [data-rocket-defer]|": true,
				},
			},
		},
		{
			name: "WP Rocket",
			version: "3.24.2",
			page: { meta: { generator: "WP Rocket 3.24.2" } },
		},
		{
			name: "Jetpack",
			page: {
				resources: [
					"https://contactform7.com/wp-content/plugins/jetpack/_inc/genericons/genericons/genericons.css?ver=3.1",
				],
			},
		},
		{
			name: "WPML",
			version: "5.2.0",
			page: { meta: { generator: "WPML ver:5.2.0 stt:1,4,3,27,28,2;" } },
		},
		{
			name: "Divi",
			version: "4.27.9",
			page: { meta: { generator: "Divi v.4.27.9" } },
		},
		{
			name: "Divi",
			page: {
				resources: [
					"https://www.elegantthemes.com/layouts/wp-content/themes/Divi/includes/builder/frontend-builder/build/bundle.modals.bff6e3e4.css?ver=4.20.2",
				],
			},
		},
		{
			name: "Slider Revolution",
			page: {
				resources: [
					"https://www.sliderrevolution.com/wp-content/cache/min/1/wp-content/plugins/revslider/core/public/js/sr7.js?ver=1795869628",
				],
			},
		},
	]);
});

test("a WordPress plugin implies WordPress", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://example.com/wp-content/plugins/contact-form-7/includes/css/styles.css?ver=6.2.6",
				],
			}),
			technologies,
		),
	);
	assert.ok(found.includes("WordPress"), found.join(", "));
});

test("Jetpack Boost's folder is not Jetpack", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://example.com/wp-content/plugins/jetpack-boost/app/assets/dist/inline-critical-css.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Jetpack"));
});
