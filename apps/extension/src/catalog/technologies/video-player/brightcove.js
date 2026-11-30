export default {
	id: "brightcove",
	name: "Brightcove",
	website: "https://www.brightcove.com",
	category: "Video player",
	// the player a site's account publishes
	signals: [
		{
			resource: /\/\/players\.brightcove\.net\/\d+\/\w+_\w+\/index\.min\.js/,
		},
	],
};
