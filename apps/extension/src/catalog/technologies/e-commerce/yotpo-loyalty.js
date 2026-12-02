export default {
	id: "yotpo-loyalty",
	name: "Yotpo Loyalty",
	website: "https://www.yotpo.com/platform/loyalty/",
	category: "E-commerce",
	brand: "yotpo",
	icon: "yotpo",
	// its loader, and the app it loads, once called Swell
	signals: [
		{
			resource:
				/\/\/cdn-loyalty\.yotpo\.com\/|\/\/cdn-swell-assets\.yotpo\.com\//,
		},
	],
};
