export default {
	id: "typesense",
	name: "Typesense",
	website: "https://typesense.org",
	category: "Search engine",
	signals: [
		// Typesense Cloud, and the key a search sends in its address
		{ resource: /\.typesense\.net\// },
		{ resource: /[?&]x-typesense-api-key=/i },
		{
			resource:
				/\/npm\/(?:typesense|typesense-instantsearch-adapter|typesense-docsearch[\w.-]*)(?:@[^/]+)?\//,
		},
		// the header its JavaScript client sends the key in
		{ script: /["'`]X-TYPESENSE-API-KEY["'`]/ },
	],
};
