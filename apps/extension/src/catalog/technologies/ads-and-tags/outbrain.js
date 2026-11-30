export default {
	id: "outbrain",
	name: "Outbrain",
	website: "https://www.outbrain.com",
	category: "Ads & tags",
	// its own widget loader; the syncs ad auctions call are not evidence
	signals: [
		{ resource: /\/\/widgets\.outbrain\.com\/outbrain\.js/ },
		{ js: "OBR.extern" },
	],
};
