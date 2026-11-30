export default {
	id: "datadome",
	name: "DataDome",
	website: "https://datadome.co",
	category: "Bot protection",
	signals: [
		{ resource: /js\.datadome\.co\/|captcha-delivery\.com/ },
		{ js: "ddjskey" },
	],
};
