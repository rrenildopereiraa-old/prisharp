export default {
	id: "geoedge",
	name: "GeoEdge",
	website: "https://www.geoedge.com",
	category: "Ads & tags",
	// its script that screens the ads a site shows
	signals: [
		{
			resource:
				/\/\/rumcdn\.geoedge\.be\/(?:[\w-]+\/grumi(?:-ip)?\.js|papi\.js)/,
		},
	],
};
