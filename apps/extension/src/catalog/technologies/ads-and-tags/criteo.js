export default {
	id: "criteo",
	name: "Criteo",
	website: "https://www.criteo.com",
	category: "Ads & tags",
	// its OneTag, and the queue it reads; its syncs come with any ad auction
	signals: [
		{
			resource:
				/\/\/(?:static\.criteo\.net|dynamic\.criteo\.com)\/js\/ld\/ld\.js/,
		},
		{ js: "criteo_q" },
	],
};
