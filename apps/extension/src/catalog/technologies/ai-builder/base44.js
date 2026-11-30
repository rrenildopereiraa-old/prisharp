export default {
	id: "base44",
	name: "Base44",
	website: "https://base44.com",
	category: "AI builder",
	signals: [
		// its SDK calls the app's API on base44.app
		{ resource: /\/\/base44\.app\/api\// },
		{
			url: /^https?:\/\/[\w-]+\.base44\.app\//,
			label: "A site on base44.app",
		},
	],
};
