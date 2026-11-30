export default {
	id: "reddit-pixel",
	name: "Reddit Pixel",
	website: "https://business.reddithelp.com/s/article/reddit-pixel",
	category: "Ads & tags",
	icon: "reddit",
	signals: [
		{ resource: /\/\/www\.redditstatic\.com\/ads\/pixel\.js/ },
		// a short name alone
		{ js: "rdt", weight: 50 },
	],
};
