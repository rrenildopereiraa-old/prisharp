export default {
	id: "boost-commerce",
	name: "Boost Commerce",
	website: "https://boostcommerce.net",
	category: "Search engine",
	// the search and filter app a Shopify shop runs, and the API it calls
	signals: [
		{
			resource:
				/\/\/cdn\.boostcommerce\.io\/|\/\/services\.mybcapps\.com\/bc-sf-filter\//,
		},
		{ js: "boostSDAppConfig" },
	],
};
