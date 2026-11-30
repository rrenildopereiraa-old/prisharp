export default {
	id: "vite",
	name: "Vite",
	website: "https://vite.dev",
	npm: "vite",
	category: "Build tool",
	signals: [
		{ resource: /\/@vite\/client/ },
		// Vite's modulepreload polyfill opens the entry chunk.
		{
			script:
				/relList;?\s*if\s*\(\s*[\w$]+\s*&&\s*[\w$]+\.supports\s*&&\s*[\w$]+\.supports\(\s*["'`]modulepreload/,
			label: "its modulepreload polyfill",
		},
		{
			html: /<script type="module" crossorigin src="[^"]*\/assets\/[\w.-]+-[\w-]{8}\.js"/,
			weight: 50,
		},
	],
};
