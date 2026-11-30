export default {
	id: "replit",
	name: "Replit",
	website: "https://replit.com",
	category: "AI builder",
	signals: [
		// the banner script its templates keep in production builds
		{ resource: /replit\.com\/public\/js\/replit-dev-banner\.js/ },
		{
			url: /^https?:\/\/[\w-]+\.replit\.app\//,
			label: "A site on replit.app",
		},
	],
};
