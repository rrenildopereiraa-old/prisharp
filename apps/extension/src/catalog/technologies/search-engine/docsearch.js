export default {
	id: "docsearch",
	name: "Algolia DocSearch",
	website: "https://docsearch.algolia.com",
	npm: "@docsearch/js",
	category: "Search engine",
	brand: "algolia",
	icon: "algolia",
	implies: ["algolia"],
	// Typesense's copy of DocSearch keeps its class names and variables
	unless: [
		{ script: /["'`]X-TYPESENSE-API-KEY["'`]/ },
		{ resource: /\.typesense\.net\// },
	],
	signals: [
		{ dom: ".DocSearch-Button, .DocSearch" },
		{ css: /--docsearch-/ },
		// the keys on its search button, as its React code writes them, for a
		// site that draws a button of its own and opens DocSearch's modal
		{
			script: /["'`]DocSearch-Button-Key DocSearch-Button-Key--pressed["'`]/,
			label: "its search button's code",
		},
	],
};
