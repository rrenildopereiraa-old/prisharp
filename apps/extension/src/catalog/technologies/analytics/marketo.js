export default {
	id: "marketo",
	name: "Marketo",
	website: "https://business.adobe.com/products/marketo.html",
	icon: "adobe",
	category: "Analytics",
	brand: "adobe",
	signals: [
		// Munchkin, its visit tracker, and the visits it reports
		{ resource: /\/\/munchkin\.marketo\.net\/|\.mktoresp\.com\/webevents\// },
		{ js: "Munchkin.init" },
	],
};
