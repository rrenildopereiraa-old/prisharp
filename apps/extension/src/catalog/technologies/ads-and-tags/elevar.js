export default {
	id: "elevar",
	name: "Elevar",
	website: "https://docs.getelevar.com",
	category: "Ads & tags",
	signals: [
		// its tag suite for Shopify, with the version in the path
		{
			resource:
				/\/\/shopify-gtm-suite\.getelevar\.com\/(?:getelevar\/(\d+(?:\.\d+)+)\/|configs\/)/,
		},
		{ js: "ElevarDataLayer" },
	],
};
