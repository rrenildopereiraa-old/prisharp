export default {
	id: "taboola",
	name: "Taboola",
	website: "https://www.taboola.com",
	category: "Ads & tags",
	// its widget's loader, named after the publisher, or its pixel. Ad
	// auctions also call Taboola's bidders and syncs from any site, so
	// those don't count.
	signals: [
		{
			resource:
				/\/\/cdn\.taboola\.com\/libtrc\/(?:[\w-]+\/loader\.js|unip\/\d+\/tfa\.js)/,
		},
	],
};
