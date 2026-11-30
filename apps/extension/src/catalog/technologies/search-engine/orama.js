export default {
	id: "orama",
	name: "Orama",
	website: "https://orama.com",
	npm: "@orama/orama",
	category: "Search engine",
	signals: [
		// Orama Cloud, which its search box asks as you type
		{ resource: /\/\/(?:collections\.orama\.com|cloud\.orama\.run)\// },
		{ dom: "orama-search-box, orama-chat-box" },
		// the address its cloud client is built with, and an error only
		// the open-source engine carries, for search run in the browser
		{ script: /["'`]https:\/\/collections\.orama\.com["'`]/ },
		{
			script: /As of version 1\.0\.0 @orama\/orama does\s+not\s+ship/,
			label: "Orama's stemmer error",
		},
	],
};
