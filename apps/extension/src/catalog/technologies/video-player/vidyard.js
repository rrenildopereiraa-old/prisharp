export default {
	id: "vidyard",
	name: "Vidyard",
	website: "https://www.vidyard.com",
	category: "Video player",
	signals: [
		{ js: "VidyardV4.api" },
		{ resource: /play\.vidyard\.com\/embed\// },
	],
};
