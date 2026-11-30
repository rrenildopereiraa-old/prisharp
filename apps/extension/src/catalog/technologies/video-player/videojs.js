export default {
	id: "videojs",
	name: "Video.js",
	website: "https://videojs.com",
	npm: "video.js",
	category: "Video player",
	signals: [
		{ js: "videojs.VERSION", version: true },
		{
			script: /\* Video\.js (\d+\.\d+\.\d+) <http:\/\/videojs\.com\/>/,
			label: "Video.js banner",
		},
		// what it puts on the player it builds around a <video>; a page
		// that only borrows its video-js class gets no control bar
		{ classes: ["video-js", "vjs-tech", "vjs-control-bar"], min: 2 },
	],
};
