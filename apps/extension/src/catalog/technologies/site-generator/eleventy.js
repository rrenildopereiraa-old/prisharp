export default {
	id: "eleventy",
	name: "Eleventy",
	website: "https://www.11ty.dev",
	npm: "@11ty/eleventy",
	category: "Site generator",
	// Eleventy 4 writes "Eleventy (Build Awesome) v4.0.0", for its new name
	signals: [
		{
			meta: [
				"generator",
				/^(?:Eleventy|Build Awesome)(?: \([^)]*\))? v?([\d.]+)/i,
			],
		},
	],
};
