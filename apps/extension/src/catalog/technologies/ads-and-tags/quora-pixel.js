export default {
	id: "quora-pixel",
	name: "Quora Pixel",
	website: "https://quoraadsupport.zendesk.com",
	category: "Ads & tags",
	// its script, and the events it sends
	signals: [
		{ resource: /\/\/a\.quora\.com\/qevents\.js|\/\/q\.quora\.com\/_\/ad\// },
	],
};
