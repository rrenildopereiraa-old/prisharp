export default {
	id: "mouseflow",
	name: "Mouseflow",
	website: "https://mouseflow.com",
	category: "Analytics",
	signals: [
		{ js: "mouseflow.version", version: true },
		{ resource: /cdn\.mouseflow\.com\/projects\// },
	],
};
