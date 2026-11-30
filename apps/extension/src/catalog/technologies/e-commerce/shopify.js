export default {
	id: "shopify",
	name: "Shopify",
	website: "https://www.shopify.com",
	category: "E-commerce",
	signals: [
		{ js: "Shopify.shop" },
		{ resource: /cdn\.shopify\.com/ },
		// a headless store, calling the Storefront API
		{ resource: /\.myshopify\.com\/api\/[\d-]+\/graphql/ },
	],
};
