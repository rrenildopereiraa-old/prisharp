export default {
	id: "g2",
	name: "G2",
	website: "https://www.g2.com",
	category: "Ads & tags",
	// the tag that credits a visit to a G2 listing
	signals: [
		{
			resource:
				/\/\/tracking(?:-api)?\.g2(?:crowd)?\.com\/attribution_tracking\/conversions\//,
		},
	],
};
