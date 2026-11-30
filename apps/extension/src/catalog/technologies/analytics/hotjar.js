export default {
	id: "hotjar",
	name: "Hotjar",
	website: "https://www.hotjar.com",
	category: "Analytics",
	signals: [
		// its snippet's settings, then the site's own settings it loads
		{ js: "_hjSettings" },
		{ js: "hjSiteSettings" },
		{ resource: /static\.hotjar\.com\/c\/hotjar-|script\.hotjar\.com\// },
	],
};
