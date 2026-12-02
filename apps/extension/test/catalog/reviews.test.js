import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

test("review widgets, from their scripts and the globals they set", () => {
	finds([
		{
			name: "Loox",
			page: {
				resources: [
					"https://loox.io/widget/CYUE8vPx6p/loox.1680126205927.js?shop=example.myshopify.com",
				],
			},
		},
		{ name: "Loox", page: { js: { __looxLoaded: true } } },
		{
			name: "Okendo",
			page: {
				resources: [
					"https://cdn-static.okendo.io/reviews-widget-plus/js/okendo-reviews.js",
				],
			},
		},
		{ name: "Okendo", page: { js: { okeWidgetApi: true } } },
		{
			name: "Stamped",
			page: { resources: ["https://cdn1.stamped.io/files/widget.min.js"] },
		},
		{
			name: "Junip",
			page: { resources: ["https://scripts.juniphq.com/v1/junip_shopify.js"] },
		},
		{
			name: "Judge.me",
			page: {
				resources: [
					"https://cdn.shopify.com/extensions/01a21bc6-a839-72ff-b3cd-38fc3404ef42/judgeme-882/assets/loader.js",
				],
			},
		},
		{ name: "Judge.me", page: { js: { jdgmSettings: true } } },
	]);
});

test("the review counts a Shopify theme keeps are not the review apps", () => {
	const found = names(
		detect(
			page({
				js: {
					MetafieldLooxRating: true,
					okendoProductReviewCount: true,
					MetafieldYotpoRating: true,
				},
			}),
			technologies,
		),
	);
	for (const name of ["Loox", "Okendo", "Yotpo"]) {
		assert.ok(!found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("Foursixty from its gallery script, Klaviyo Reviews from its app's flag", () => {
	finds([
		{
			name: "Foursixty",
			page: {
				resources: ["https://foursixty.com/media/scripts/fs.embed.v2.5.js"],
			},
		},
		{
			name: "Klaviyo Reviews",
			page: {
				html: "<script> window.klaviyoReviewsProductDesignMode = false </script>",
			},
		},
	]);
	// Klaviyo's sign-up forms alone are not its reviews
	const found = names(
		detect(
			page({
				resources: [
					"https://static.klaviyo.com/onsite/js/XqQ9Vp/klaviyo.js?company_id=XqQ9Vp",
				],
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Klaviyo"));
	assert.ok(!found.includes("Klaviyo Reviews"));
});
