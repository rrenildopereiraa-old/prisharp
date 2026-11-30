export default {
	id: "lovable",
	name: "Lovable",
	website: "https://lovable.dev",
	category: "AI builder",
	signals: [
		// the tags its template's index.html ships
		{ meta: ["author", /^Lovable$/] },
		{ meta: ["og:image", /lovable\.dev\/opengraph-image/] },
		{ meta: ["twitter:site", /^@lovable_dev$/] },
		{ resource: /cdn\.gpteng\.co\/gptengineer\.js/ },
		{
			url: /^https?:\/\/[\w-]+\.lovable\.app\//,
			label: "A site on lovable.app",
		},
	],
};
