export default {
	id: "sourcepoint",
	name: "Sourcepoint",
	website: "https://sourcepoint.com",
	category: "Cookie consent",
	signals: [
		{ resource: /\/\/cdn\.privacy-mgmt\.com\/(?:unified|wrapper)\// },
		{ js: "_sp_", weight: 50 },
	],
};
