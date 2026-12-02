export default {
	id: "youtube",
	name: "YouTube",
	website: "https://www.youtube.com",
	category: "Video player",
	brand: "google",
	signals: [
		// the player YouTube's embed code puts in an iframe, from either
		// of its domains; a link to a video only points at youtube.com/watch
		{
			dom: "iframe[src*='youtube.com/embed/'], iframe[src*='youtube-nocookie.com/embed/']",
		},
		{ resource: /\/\/www\.youtube(?:-nocookie)?\.com\/embed\// },
		// the IFrame Player API, and the script it loads
		{ js: "YT.Player" },
		{
			resource:
				/\/\/www\.youtube\.com\/(?:iframe_api|s\/player\/\w+\/www-widgetapi)/,
		},
	],
};
