export default {
	id: "raygun",
	name: "Raygun",
	website: "https://raygun.com",
	category: "Monitoring",
	signals: [
		// the function its snippet queues calls through
		{ js: "rg4js" },
		{ resource: /cdn\.raygun\.io\/raygun4js\// },
	],
};
