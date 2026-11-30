export default {
	id: "dynamic-yield",
	name: "Dynamic Yield",
	website: "https://www.dynamicyield.com",
	category: "A/B testing",
	signals: [
		{
			resource:
				/\/\/cdn(?:-eu)?\.dynamicyield\.com\/api\/\d+\/api_(?:dynamic|static)\.js/,
		},
		{ js: "DY.recommendationContext" },
	],
};
