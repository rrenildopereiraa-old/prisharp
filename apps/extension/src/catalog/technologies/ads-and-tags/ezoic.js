export default {
	id: "ezoic",
	name: "Ezoic",
	website: "https://www.ezoic.com",
	category: "Ads & tags",
	signals: [
		{ resource: /\/\/(?:www\.)?ezojs\.com\/ezoic\/sa\.min\.js/ },
		{ js: "ezstandalone" },
	],
};
