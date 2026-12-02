export default {
	id: "commerce-layer",
	name: "Commerce Layer",
	website: "https://commercelayer.io",
	category: "E-commerce",
	signals: [
		// the sign-in and API a storefront calls from the browser
		{ resource: /^https:\/\/[\w-]+\.commercelayer\.io\/(?:oauth|api)\// },
	],
};
