export default {
	id: "spotify-pixel",
	name: "Spotify Pixel",
	website: "https://ads.spotify.com",
	category: "Ads & tags",
	// its script, and the settings it reads for the site's pixel
	signals: [
		{
			resource:
				/\/\/pixel\.byspotify\.com\/ping(?:\.min)?\.js|\/\/pixels\.spotify\.com\/v1\/config\//,
		},
	],
};
