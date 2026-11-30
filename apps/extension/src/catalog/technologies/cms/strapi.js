export default {
	id: "strapi",
	name: "Strapi",
	website: "https://strapi.io",
	npm: "@strapi/strapi",
	category: "CMS",
	// the media host of Strapi Cloud; a server of its own has no address
	// that tells it apart
	signals: [
		{ resource: /(?:\/\/|%2F%2F)[\w-]+\.media\.strapiapp\.com(?:\/|%2F)/ },
		// the API of a Strapi Cloud project, called from the site's code
		{
			script: /["'`]https:\/\/[\w-]+\.strapiapp\.com\/api\//,
			label: "a Strapi Cloud API address in its code",
		},
	],
};
