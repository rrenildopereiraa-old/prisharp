export default {
	id: "skimlinks",
	name: "Skimlinks",
	website: "https://skimlinks.com",
	category: "Ads & tags",
	signals: [
		{ resource: /\/\/s\.skimresources\.com\/js\/\w+\.skimlinks\.js/ },
		{ js: "skimlinksAPI" },
	],
};
