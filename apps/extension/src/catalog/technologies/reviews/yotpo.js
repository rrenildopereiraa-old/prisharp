export default {
	id: "yotpo",
	name: "Yotpo",
	website: "https://www.yotpo.com",
	category: "Reviews",
	brand: "yotpo",
	signals: [
		{ js: "yotpoWidgetsContainer" },
		{
			resource: /cdn-widgetsrepository\.yotpo\.com\/|staticw2\.yotpo\.com\//,
		},
	],
};
