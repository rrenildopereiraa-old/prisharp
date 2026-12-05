export default {
	id: "techtarget",
	name: "TechTarget",
	website: "https://www.techtarget.com",
	category: "Ads & tags",
	// its tracking script, and the visits it sends
	signals: [
		{
			resource:
				/\/\/trk\.techtarget\.com\/tracking\.js|\/\/ibc-flow\.techtarget\.com\/a\//,
		},
	],
};
