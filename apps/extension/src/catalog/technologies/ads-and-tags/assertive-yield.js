export default {
	id: "assertive-yield",
	name: "Assertive Yield",
	website: "https://www.assertiveyield.com",
	category: "Ads & tags",
	// the page views and ad results it records
	signals: [
		{
			resource:
				/\/\/event\.ay\.delivery\/|\/\/\w+\.ay\.delivery\/(?:floorPrice|viewability)\//,
		},
	],
};
