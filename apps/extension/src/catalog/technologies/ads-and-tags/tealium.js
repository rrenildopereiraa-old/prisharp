export default {
	id: "tealium",
	name: "Tealium",
	website: "https://tealium.com",
	category: "Ads & tags",
	signals: [
		// utag.js, from the site's account on Tealium's CDN
		{ resource: /\/\/tags\.tiqcdn\.com\/utag\// },
		{ js: "utag.cfg.v" },
	],
};
