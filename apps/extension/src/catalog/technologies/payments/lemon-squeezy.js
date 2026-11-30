export default {
	id: "lemon-squeezy",
	name: "Lemon Squeezy",
	website: "https://www.lemonsqueezy.com",
	category: "Payments",
	icon: "lemonsqueezy",
	signals: [
		{
			resource:
				/app\.lemonsqueezy\.com\/js\/lemon\.js|assets\.lemonsqueezy\.com\/lemon\.js/,
		},
		{ js: "LemonSqueezy" },
	],
};
