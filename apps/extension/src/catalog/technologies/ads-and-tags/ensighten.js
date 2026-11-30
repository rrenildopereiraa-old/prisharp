export default {
	id: "ensighten",
	name: "Ensighten",
	website: "https://www.ensighten.com",
	category: "Ads & tags",
	signals: [
		// the bootstrap the site's account serves, and the global it sets
		{
			resource:
				/\/\/nexus\.ensighten\.com\/[\w-]+\/[\w-]+\/(?:Bootstrap\.js|serverComponent\.php)/,
		},
		{ js: "Bootstrapper.ensightenOptions" },
	],
};
