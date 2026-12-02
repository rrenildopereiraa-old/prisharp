export default {
	id: "venmo",
	name: "Venmo",
	website: "https://venmo.com/business/",
	category: "Payments",
	brand: "paypal",
	signals: [
		// a Shopify shop's PayPal settings, when it takes Venmo too
		{ dom: "[data-venmo-supported='true']" },
		// PayPal's checkout script, asked to offer Venmo
		{ resource: /paypal\.com\/sdk\/js\?[^#]*enable-funding=[^&#]*venmo/ },
	],
};
