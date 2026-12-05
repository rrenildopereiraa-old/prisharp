export default {
	id: "adnami",
	name: "Adnami",
	website: "https://www.adnami.io",
	category: "Ads & tags",
	// its script for high-impact ad formats
	signals: [
		{ resource: /\/\/(?:macro|functions)\.adnami\.io\/(?:api\/)?macro\// },
	],
};
