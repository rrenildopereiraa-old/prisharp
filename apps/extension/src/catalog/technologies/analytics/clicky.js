export default {
	id: "clicky",
	name: "Clicky",
	website: "https://clicky.com",
	category: "Analytics",
	signals: [
		// the site ids its snippet hands the tracker
		{ js: "clicky_site_ids" },
		{ resource: /(?:static|in)\.getclicky\.com\// },
	],
};
