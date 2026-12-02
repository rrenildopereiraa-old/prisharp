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
	signals: [{ dom: ".DocSearch-Button, .DocSearch" }, { css: /--docsearch-/ }],
};
