export default {
	id: "prismic",
	name: "Prismic",
	website: "https://prismic.io",
	category: "CMS",
	signals: [
		{
			resource: /(?:\/\/|%2F%2F)images\.prismic\.io(?:\/|%2F)[\w-]+(?:\/|%2F)/,
		},
		// the toolbar its previews load, named after the site's repository
		{ resource: /\/\/static\.cdn\.prismic\.io\/prismic\.js\?/ },
	],
};
