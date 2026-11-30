export default {
	id: "pendo",
	name: "Pendo",
	website: "https://www.pendo.io",
	category: "Analytics",
	signals: [
		{ js: "pendo.VERSION" },
		{ resource: /cdn\.(?:eu\.)?pendo\.io\/agent\/static\// },
	],
};
