export default {
	id: "tvscientific",
	name: "tvScientific",
	website: "https://www.tvscientific.com",
	category: "Ads & tags",
	// its pixel, which ties site visits to TV ads
	signals: [
		{
			resource:
				/\/\/tvspix\.com\/t\.png|\/\/assets\.tvscipixel\.com\/tvscientific-pix/,
		},
	],
};
