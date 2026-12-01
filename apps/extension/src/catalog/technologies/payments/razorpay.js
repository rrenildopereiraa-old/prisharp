export default {
	id: "razorpay",
	name: "Razorpay",
	website: "https://razorpay.com",
	category: "Payments",
	signals: [
		{ resource: /checkout\.razorpay\.com\/v1\/checkout\.js/ },
		{ js: "Razorpay.emi.calculatePlan" },
	],
};
