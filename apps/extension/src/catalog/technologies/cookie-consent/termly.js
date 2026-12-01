export default {
	id: "termly",
	name: "Termly",
	website: "https://termly.io",
	category: "Cookie consent",
	signals: [
		// its resource blocker, or the embed its policies load
		{ resource: /\/\/app\.termly\.io\/(?:resource-blocker|embed)/ },
		{ js: "Termly.getConsentState" },
	],
};
