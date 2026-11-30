export default {
	id: "tiktok-pixel",
	name: "TikTok Pixel",
	website: "https://ads.tiktok.com/help/article/tiktok-pixel",
	category: "Ads & tags",
	icon: "tiktok",
	signals: [
		// the name its snippet keeps the queue under, which events.js reads
		{ js: "TiktokAnalyticsObject" },
		{ resource: /analytics\.tiktok\.com\/i18n\/pixel\// },
	],
};
