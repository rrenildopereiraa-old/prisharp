export default {
	id: "microad",
	name: "MicroAd",
	website: "https://www.microad.co.jp",
	category: "Ads & tags",
	// its conversion and ad scripts
	signals: [
		{
			resource:
				/\/\/cdn\.microad\.jp\/(?:js\/track\.js|compass\/)|\/\/j\.microad\.net\/js\/compass\.js/,
		},
	],
};
