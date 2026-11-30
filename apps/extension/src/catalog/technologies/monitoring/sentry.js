export default {
	id: "sentry",
	name: "Sentry",
	website: "https://sentry.io",
	category: "Monitoring",
	signals: [
		{ js: "__SENTRY__" },
		{ resource: /browser\.sentry-cdn\.com|\.ingest\.(?:\w+\.)?sentry\.io/ },
	],
};
