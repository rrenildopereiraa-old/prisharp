export default {
	id: "paypal",
	name: "PayPal",
	website: "https://developer.paypal.com",
	category: "Payments",
	signals: [
		// the JavaScript SDK and the older checkout.js
		{ resource: /paypal\.com\/sdk\/js|paypalobjects\.com\/api\/checkout/ },
		{ js: "paypal.version", version: true },
		{ dom: "[data-paypal-button], .paypal-buttons" },
	],
};
