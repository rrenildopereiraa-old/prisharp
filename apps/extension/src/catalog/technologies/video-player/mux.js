export default {
	id: "mux",
	name: "Mux",
	website: "https://www.mux.com",
	category: "Video player",
	signals: [
		// the streams and thumbnails it serves
		{ resource: /\/\/(?:stream|image)\.mux\.com\// },
		{ dom: "mux-player, mux-video" },
	],
};
