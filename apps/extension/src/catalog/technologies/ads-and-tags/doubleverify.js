export default {
	id: "doubleverify",
	name: "DoubleVerify",
	website: "https://doubleverify.com",
	category: "Ads & tags",
	// the publisher tag, under the site's own account and campaign
	signals: [
		{ resource: /\/\/pub\.doubleverify\.com\/dvtag\/\d+\/\w+\/pub\.js/ },
	],
};
