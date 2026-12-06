export default {
	id: "flux",
	name: "FLUX",
	website: "https://flux.jp",
	category: "Ads & tags",
	// its ad script, named for the site, and what it records
	signals: [
		{ resource: /\/\/flux-cdn\.com\/client\/|\/\/a\.flux\.jp\/analytics\./ },
	],
};
