export default {
	id: "wistia",
	name: "Wistia",
	website: "https://wistia.com",
	category: "Video player",
	signals: [
		{ js: "Wistia.api" },
		{ resource: /fast\.wistia\.(?:com|net)\/(?:assets\/external|embed)\// },
	],
};
