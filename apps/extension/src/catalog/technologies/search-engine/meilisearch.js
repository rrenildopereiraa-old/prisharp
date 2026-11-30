export default {
	id: "meilisearch",
	name: "Meilisearch",
	website: "https://www.meilisearch.com",
	category: "Search engine",
	signals: [
		// Meilisearch Cloud, and its clients from a CDN
		{ resource: /\.meilisearch\.io\// },
		{
			resource:
				/\/npm\/(?:meilisearch|@meilisearch\/[\w-]+|docs-searchbar\.js)(?:@[^/]+)?\//,
		},
		// the header its JavaScript client names itself in
		{ script: /["'`]X-Meilisearch-Client["'`]/ },
	],
};
