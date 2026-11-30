export default {
	id: "shopware",
	name: "Shopware",
	website: "https://www.shopware.com",
	category: "E-commerce",
	signals: [
		// the files of its Storefront, wherever the shop serves them from
		{ resource: /\/bundles\/storefront\// },
		// what its Storefront sets on every page, each a common name alone
		{ js: "salesChannelId", weight: 50 },
		{ js: "PluginManager", weight: 50 },
	],
};
