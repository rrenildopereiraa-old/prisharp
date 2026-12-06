export default {
	id: "afterpay",
	name: "Afterpay",
	website: "https://www.afterpay.com",
	category: "Payments",
	signals: [
		// the script a shop loads to show its pay-in-four offers
		{ resource: /\/\/js\.afterpay\.com\/afterpay-[\d.x]+\.js/ },
		{ js: "Afterpay.version", version: true },
		// the logo a shop shows among the ways to pay
		{ dom: "[aria-label='Afterpay']" },
	],
};
