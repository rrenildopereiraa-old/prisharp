export default {
	id: "jw-player",
	name: "JW Player",
	website: "https://jwx.com",
	category: "Video player",
	signals: [
		{ js: "jwplayer.version", value: /^\d+\.\d+\.\d+/, version: true },
		{
			resource:
				/\/\/(?:cdn|ssl)\.jwplayer\.com\/|\/\/content\.jwplatform\.com\/libraries\//,
		},
	],
};
