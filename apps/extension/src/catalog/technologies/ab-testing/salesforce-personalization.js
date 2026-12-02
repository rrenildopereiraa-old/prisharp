export default {
	id: "salesforce-personalization",
	name: "Salesforce Personalization",
	website: "https://www.salesforce.com/marketing/personalization/",
	category: "A/B testing",
	brand: "salesforce",
	icon: "salesforce",
	// Marketing Cloud Personalization, once Evergage, and its beacon
	signals: [
		{ resource: /\/\/cdn\.evgnet\.com\/beacon\// },
		{ js: "SalesforceInteractions.init" },
	],
};
