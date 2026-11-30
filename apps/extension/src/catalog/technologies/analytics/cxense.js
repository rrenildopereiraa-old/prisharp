export default {
	id: "cxense",
	name: "Cxense",
	website: "https://piano.io/product/dmp/",
	category: "Analytics",
	// Piano's audience data platform, still served from Cxense's own CDN
	icon: "piano",
	signals: [
		{ resource: /\/\/cdn\.cxense\.com\/cx(?:\.cce)?\.js/ },
		{ js: "cX.callQueue" },
	],
};
