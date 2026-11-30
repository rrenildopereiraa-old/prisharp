export default {
	id: "prestashop",
	name: "PrestaShop",
	website: "https://www.prestashop.com",
	category: "E-commerce",
	signals: [
		// the store's addresses, which its themes read since 1.7
		{ js: "prestashop.urls" },
		// the files it combines a theme's styles and scripts into
		{
			resource:
				/\/themes\/[\w-]+\/assets\/cache\/(?:theme|head|bottom)-[\w-]+\.(?:css|js)/,
		},
	],
};
