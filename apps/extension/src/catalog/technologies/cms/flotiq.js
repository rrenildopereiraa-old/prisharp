export default {
	id: "flotiq",
	name: "Flotiq",
	website: "https://flotiq.com",
	category: "CMS",
	signals: [
		// the address Flotiq serves a site's media from, sized on request
		{ resource: /^https:\/\/api\.flotiq\.com\/image\/\d+x\d+\/_media-/ },
	],
};
