import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

test("PayPal, from its SDK", () => {
	const found = names(
		detect(
			page({
				resources: ["https://www.paypal.com/sdk/js?client-id=abc&currency=EUR"],
				js: { "paypal.version": "5.0.475" },
			}),
			technologies,
		),
	);
	assert.deepEqual(found, ["PayPal 5.0.475"]);
});

test("payment providers, from the checkout scripts they load", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://app.lemonsqueezy.com/js/lemon.js",
					"https://cdn.paddle.com/paddle/v2/paddle.js",
					"https://cdn.jsdelivr.net/npm/@polar-sh/checkout@0.1/dist/embed.global.js",
					"https://gumroad.com/js/gumroad.js",
					"https://js.braintreegateway.com/web/3.97.2/js/client.min.js",
					"https://checkoutshopper-live.adyen.com/checkoutshopper/sdk/5.0/adyen.js",
					"https://web.squarecdn.com/v1/square.js",
					"https://js.klarna.com/web-sdk/v1/klarna.js",
				],
			}),
			technologies,
		),
	);
	assert.deepEqual(found.sort(), [
		"Adyen",
		"Braintree",
		"Gumroad",
		"Klarna",
		"Lemon Squeezy",
		"Paddle",
		"Polar",
		"Square",
		"jsDelivr",
	]);
});

test("payments and subscriptions, from the scripts shops load", () => {
	finds([
		{
			name: "Afterpay",
			page: { resources: ["https://js.afterpay.com/afterpay-1.x.js"] },
		},
		{
			name: "Afterpay",
			version: "1.32.19",
			page: { js: { "Afterpay.version": "1.32.19" } },
		},
		{
			name: "Sezzle",
			page: {
				resources: [
					"https://widget.sezzle.com/v1/javascript/price-widget?uuid=4d8f7ce4",
				],
			},
		},
		{
			name: "Recharge",
			page: {
				resources: [
					"https://static.rechargecdn.com/static/js/recharge.js?shop=example.myshopify.com",
				],
			},
		},
		{
			name: "Chargebee",
			page: { resources: ["https://js.chargebee.com/v2/chargebee.js"] },
		},
	]);
});

test("Shop Pay and a shop's PayPal checkout, from what Shopify loads and writes", () => {
	finds([
		{
			name: "Shop Pay",
			page: { resources: ["https://shop.app/pay/session?v=1&shop_id=1"] },
		},
		{
			name: "PayPal",
			page: { dom: { "#in-context-paypal-metadata|": true } },
		},
	]);
	// Shop's other pages, and a shop without either
	const found = names(
		detect(
			page({
				resources: [
					"https://shop.app/checkouts/internal/preloads.js?shop_id=1",
					"https://shop.app/sign-in",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Shop Pay"));
	assert.ok(!found.includes("PayPal"));
});

test("Razorpay, from its checkout", () => {
	finds([
		{
			name: "Razorpay",
			page: { resources: ["https://checkout.razorpay.com/v1/checkout.js"] },
		},
		{ name: "Razorpay", page: { js: { "Razorpay.emi.calculatePlan": true } } },
	]);
	// a link to Razorpay's site, and a global of the same name
	const found = names(
		detect(
			page({
				js: { Razorpay: true },
				resources: ["https://razorpay.com/payment-gateway/"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Razorpay"));
});

test("Apple Pay and Venmo from a Shopify shop's checkout settings", () => {
	finds([
		{
			name: "Apple Pay",
			page: { dom: { "script#apple-pay-shop-capabilities|": true } },
		},
		{ name: "Apple Pay", page: { dom: { "apple-pay-button|": true } } },
		{
			name: "Venmo",
			page: { dom: { "[data-venmo-supported='true']|": true } },
		},
		{
			name: "Venmo",
			page: {
				resources: [
					"https://www.paypal.com/sdk/js?client-id=abc&enable-funding=venmo,paylater",
				],
			},
		},
	]);
	// a shop whose PayPal settings say no Venmo, as allbirds.com's do
	const found = names(
		detect(
			page({
				html: '<div id="shopify-paypal-metadata" data-venmo-supported="false"></div>',
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Venmo"));
});

// a second batch from the same count of outside hosts
test("Fundraise Up, from their scripts and calls", () => {
	finds([
		{
			name: "Fundraise Up",
			page: { resources: ["https://cdn.fundraiseup.com/widget/ADAHKUXY"] },
		},
	]);
});

test("Fundraise Up is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://fundraiseup.com/favicon-32x32.png"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Fundraise Up"), found.join(", "));
});

test("Afterpay, from the logo a shop shows among the ways to pay", () => {
	finds([
		{ name: "Afterpay", page: { dom: { "[aria-label='Afterpay']|": true } } },
	]);
});
