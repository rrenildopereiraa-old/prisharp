export default {
	id: "nielsen",
	name: "Nielsen",
	website: "https://www.nielsen.com",
	category: "Analytics",
	// the Digital Content Ratings SDK and the site's own config for it
	signals: [
		{
			resource:
				/\/\/cdn-gl\.imrworldwide\.com\/(?:conf\/[\w-]+\.js|novms\/js\/\d+\/nlsSDK\d+\.bundle\.min\.js)/,
		},
		{ js: "NOLBUNDLE" },
	],
};
