export default {
	id: "datagrail",
	name: "DataGrail",
	website: "https://www.datagrail.io",
	category: "Cookie consent",
	// its consent banner, from a path with the site's ids
	signals: [
		{
			resource:
				/\/\/api\.consentjs\.datagrail\.io\/(?:consent\/)?[\w-]+\/[\w-]+\/consent(?:-loader)?\.js|\/\/api\.consentjs\.datagrail\.io\/[\w-]+\/webflow\.js/,
		},
	],
};
