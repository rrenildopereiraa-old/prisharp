export default {
	id: "criteo",
	name: "Criteo",
	website: "https://www.criteo.com",
	category: "Ads & tags",
	// its OneTag, the ids it shares through Google Ad Manager when a site turns
	// that on, and the queue it reads; its syncs come with any ad auction
	signals: [
		{
			resource:
				/\/\/(?:static\.criteo\.net|dynamic\.criteo\.com)\/js\/ld\/(?:ld|publishertag\.ids)\.js/,
		},
		{ js: "criteo_q" },
	],
};
