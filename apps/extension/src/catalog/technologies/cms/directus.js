export default {
	id: "directus",
	name: "Directus",
	website: "https://directus.io",
	npm: "directus",
	category: "CMS",
	// a file on Directus Cloud, by the id Directus gives it
	signals: [
		{
			resource:
				/(?:\/\/|%2F%2F)[\w-]+\.directus\.app(?:\/|%2F)assets(?:\/|%2F)[\da-f]{8}-[\da-f]{4}-/,
		},
	],
};
