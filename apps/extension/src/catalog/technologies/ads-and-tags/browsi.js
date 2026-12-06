export default {
	id: "browsi",
	name: "Browsi",
	website: "https://getbrowsi.com",
	category: "Ads & tags",
	// its script, and the ad placements it asks for
	signals: [
		{
			resource:
				/\/\/cdn\.browsiprod\.com\/bootstrap\/|\/\/yield-manager\.browsiprod\.com\/supply\//,
		},
	],
};
