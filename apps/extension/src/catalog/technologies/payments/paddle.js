export default {
	id: "paddle",
	name: "Paddle",
	website: "https://www.paddle.com",
	category: "Payments",
	signals: [
		{ resource: /cdn\.paddle\.com\/paddle\// },
		{ js: "Paddle.Checkout" },
	],
};
