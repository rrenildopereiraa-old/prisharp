export default {
	id: "chartbeat",
	name: "Chartbeat",
	website: "https://chartbeat.com",
	category: "Analytics",
	signals: [
		// the settings its snippet writes for the tracker
		{ js: "_sf_async_config" },
		{ resource: /static\d?\.chartbeat\.com\/js\/|ping\.chartbeat\.net\// },
	],
};
