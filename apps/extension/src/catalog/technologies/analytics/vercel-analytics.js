export default {
	id: "vercel-analytics",
	name: "Vercel Analytics",
	website: "https://vercel.com/analytics",
	category: "Analytics",
	brand: "vercel",
	icon: "vercel",
	signals: [
		{
			resource:
				/\/_vercel\/insights\/script\.js|va\.vercel-scripts\.com\/v1\/script/,
		},
		// bundled into the site's own code: the queue it sets up, and its mode
		{ js: "va", weight: 50 },
		{ js: "vam", weight: 50 },
	],
};
