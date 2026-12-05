export default {
	id: "yahoo-japan-ads",
	name: "Yahoo! JAPAN Ads",
	website: "https://ads-promo.yahoo.co.jp",
	category: "Ads & tags",
	// its site tag, and the script that shows its ads
	signals: [
		{
			resource:
				/\/\/s\.yimg\.jp\/images\/listing\/tool\/cv\/ytag\.js|\/\/yads\.c\.yimg\.jp\/js\/yads/,
		},
	],
};
