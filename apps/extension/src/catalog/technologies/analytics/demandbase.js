export default {
	id: "demandbase",
	name: "Demandbase",
	website: "https://www.demandbase.com",
	category: "Analytics",
	signals: [
		{ resource: /\/\/(?:tag|scripts)\.demandbase\.com\/[\w/]+\.min\.js/ },
	],
};
