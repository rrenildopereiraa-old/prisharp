export default {
	id: "ghost",
	name: "Ghost",
	website: "https://ghost.org",
	category: "CMS",
	signals: [
		{ meta: ["generator", /^Ghost ([\d.]+)/] },
		// Portal and search, which Ghost loads from jsDelivr
		{ resource: /cdn\.jsdelivr\.net\/ghost\/(?:portal|sodo-search)@/ },
	],
};
