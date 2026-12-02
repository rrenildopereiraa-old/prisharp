export default {
	id: "microsoft-ads",
	name: "Microsoft Advertising",
	website: "https://ads.microsoft.com",
	category: "Ads & tags",
	brand: "microsoft",
	icon: "bing",
	// its UET tag, and the queue the tag reads
	signals: [
		{ resource: /\/\/bat\.bing\.(?:com|net)\/bat\.js/ },
		{ js: "uetq" },
	],
};
