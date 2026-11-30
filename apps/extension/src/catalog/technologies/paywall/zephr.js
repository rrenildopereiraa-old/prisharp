export default {
	id: "zephr",
	name: "Zephr",
	website: "https://www.zuora.com/products/zephr/",
	category: "Paywall",
	icon: "zuora",
	signals: [
		{ resource: /\/\/assets\.zephr\.com\/zephr-browser\/(\d+\.\d+\.\d+)\// },
		{ js: "zephrBrowser" },
	],
};
