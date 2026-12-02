export default {
	id: "adobe-analytics",
	name: "Adobe Analytics",
	website: "https://business.adobe.com/products/adobe-analytics.html",
	category: "Analytics",
	brand: "adobe",
	icon: "adobe",
	signals: [
		// AppMeasurement, and the hits it sends to the site's report suite
		{ js: "s_c_il" },
		{ resource: /\/b\/ss\/[\w,-]+\/\d+\/JS-(\d+\.\d+\.\d+)[\w-]*\// },
	],
};
