export default {
	id: "vimeo",
	name: "Vimeo",
	website: "https://vimeo.com",
	category: "Video player",
	signals: [
		// the player Vimeo's embed code puts in an iframe
		{ dom: "iframe[src*='player.vimeo.com/video/']" },
		{ resource: /\/\/player\.vimeo\.com\/video\/\d/ },
		// its Player SDK, from player.vimeo.com/api/player.js or npm
		{ js: "Vimeo.Player" },
		{
			script: /\/\*! @vimeo\/player v\d+\.\d+\.\d+ \| \(c\) \d{4} Vimeo/,
			label: "@vimeo/player banner",
		},
	],
};
