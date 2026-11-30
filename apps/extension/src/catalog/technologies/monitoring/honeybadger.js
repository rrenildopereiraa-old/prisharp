export default {
	id: "honeybadger",
	name: "Honeybadger",
	website: "https://www.honeybadger.io",
	category: "Monitoring",
	signals: [
		{ js: "Honeybadger.notify" },
		{ resource: /js\.honeybadger\.io\// },
	],
};
