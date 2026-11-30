export default {
	id: "doofinder",
	name: "Doofinder",
	website: "https://www.doofinder.com",
	category: "Search engine",
	signals: [
		{ resource: /\/\/cdn\.doofinder\.com\/apps\/loader\// },
		// the store's settings, from the region that serves it
		{ resource: /\/\/\w+-config\.doofinder\.com\// },
		{ js: "doofinderApp" },
	],
};
