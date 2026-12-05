export default {
	id: "podscribe",
	name: "Podscribe",
	website: "https://podscribe.com",
	category: "Ads & tags",
	// its pixel, which counts visits from podcast ads
	signals: [
		{ resource: /\/\/cdn\.pdst\.fm\/ping(?:\.min)?\.js|\/\/ping\.pdst\.fm\// },
	],
};
