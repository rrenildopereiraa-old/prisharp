export default {
	id: "carbon",
	name: "Carbon",
	website: "https://carbondesignsystem.com",
	npm: "@carbon/react",
	category: "Component library",
	signals: [
		{ css: /\.cds--[a-z]/ },
		{
			classes: [
				"cds--btn",
				"cds--header",
				"cds--side-nav",
				"cds--grid",
				"cds--text-input",
				"cds--list-box",
				"cds--modal",
				"cds--tabs",
			],
			min: 1,
		},
	],
};
