export default {
	id: "affirm",
	name: "Affirm",
	website: "https://www.affirm.com",
	category: "Payments",
	// the script a shop loads to show its pay-over-time offers
	signals: [
		{ resource: /\/\/cdn1(?:-sandbox)?\.affirm\.com\/js\/v2\/affirm\.js/ },
	],
};
