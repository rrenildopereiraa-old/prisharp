export default {
	id: "raptive",
	name: "Raptive",
	website: "https://raptive.com",
	category: "Ads & tags",
	// once AdThrive, and still served from its address
	signals: [
		{ resource: /\/\/ads\.adthrive\.com\/sites\/[0-9a-f]{24}\/ads\.min\.js/ },
		{ js: "adthriveCLS" },
	],
};
