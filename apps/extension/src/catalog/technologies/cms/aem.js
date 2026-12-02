export default {
	id: "aem",
	name: "Adobe Experience Manager",
	website:
		"https://business.adobe.com/products/experience-manager/adobe-experience-manager.html",
	category: "CMS",
	brand: "adobe",
	icon: "adobe",
	signals: [
		{ resource: /\/etc\.clientlibs\// },
		{ html: /["'(]\/content\/dam\//, weight: 50 },
	],
};
