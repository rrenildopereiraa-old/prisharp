export default {
	id: "coveo",
	name: "Coveo",
	website: "https://www.coveo.com",
	category: "Search engine",
	// its search components and their themes
	signals: [
		{
			resource:
				/\/\/static\.cloud\.coveo\.com\/(?:atomic|headless|searchui|relay)\//,
		},
	],
};
