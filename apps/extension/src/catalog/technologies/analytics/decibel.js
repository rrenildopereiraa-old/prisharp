export default {
	id: "decibel",
	name: "Decibel",
	website: "https://www.medallia.com/platform/digital-experience-analytics/",
	category: "Analytics",
	icon: "medallia",
	// Medallia's experience analytics, still served from Decibel's own CDN
	signals: [
		{ resource: /\/\/(?:cdn|collection)\.decibelinsight\.net\/i\/\d+\// },
	],
};
