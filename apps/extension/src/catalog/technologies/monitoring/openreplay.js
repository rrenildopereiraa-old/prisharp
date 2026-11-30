export default {
	id: "openreplay",
	name: "OpenReplay",
	website: "https://openreplay.com",
	category: "Monitoring",
	signals: [
		{ js: "__OPENREPLAY__" },
		{ resource: /static\.openreplay\.com\/|api\.openreplay\.com\/ingest\// },
	],
};
