export default {
	id: "umami",
	name: "Umami",
	website: "https://umami.is",
	category: "Analytics",
	signals: [
		{ js: "umami.track" },
		{ resource: /cloud\.umami\.is\/script\.js/ },
	],
};
