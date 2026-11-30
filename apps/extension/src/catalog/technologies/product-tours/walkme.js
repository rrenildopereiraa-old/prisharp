export default {
	id: "walkme",
	name: "WalkMe",
	website: "https://www.walkme.com",
	category: "Product tours",
	// the snippet the site's account publishes, from its region's CDN
	signals: [
		{ resource: /\/\/(?:[a-z]{2}-)?cdn\.walkme\.com\/users\/\w+\// },
		{ js: "WalkMeAPI" },
	],
};
