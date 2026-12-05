export default {
	id: "siteimprove-analytics",
	name: "Siteimprove Analytics",
	website: "https://www.siteimprove.com",
	category: "Analytics",
	// its tracking script, named after the site's account
	signals: [
		{ resource: /\/\/siteimproveanalytics\.com\/js\/siteanalyze_\d+\.js/ },
	],
};
