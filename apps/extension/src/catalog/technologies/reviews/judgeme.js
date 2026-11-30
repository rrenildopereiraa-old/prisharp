export default {
	id: "judgeme",
	name: "Judge.me",
	website: "https://judge.me",
	category: "Reviews",
	signals: [
		// its widgets, from its own CDN or its Shopify app's folder
		{ resource: /\/\/cdn(?:widget)?\.judge\.me\/|\/judgeme-\d+\/assets\// },
		{ js: "jdgmSettings" },
	],
};
