export default {
	id: "apple-pay",
	name: "Apple Pay",
	website: "https://www.apple.com/apple-pay/",
	category: "Payments",
	brand: "apple",
	icon: "applepay",
	signals: [
		// the settings a Shopify shop writes for its Apple Pay button
		{ dom: "script#apple-pay-shop-capabilities" },
		// Apple's own button, and the script that draws it
		{ dom: "apple-pay-button" },
		{ resource: /\/\/applepay\.cdn-apple\.com\/jsapi\// },
	],
};
