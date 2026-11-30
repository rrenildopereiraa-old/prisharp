export default {
	id: "simple-analytics",
	name: "Simple Analytics",
	website: "https://www.simpleanalytics.com",
	category: "Analytics",
	icon: "simpleanalytics",
	signals: [
		{ js: "sa_loaded" },
		{ resource: /(?:scripts|queue)\.simpleanalyticscdn\.com\// },
	],
};
