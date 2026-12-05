export default {
	id: "influ2",
	name: "Influ2",
	website: "https://www.influ2.com",
	category: "Ads & tags",
	// its tracker, and the visits it sends
	signals: [
		{
			resource:
				/\/\/www\.influ2\.com\/tracker|\/\/t\.influ2\.com\/(?:u|p\/vt)\//,
		},
	],
};
