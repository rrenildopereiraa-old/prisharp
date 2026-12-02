export default {
	id: "salesforce-commerce",
	name: "Salesforce Commerce Cloud",
	website: "https://www.salesforce.com/commerce/",
	category: "E-commerce",
	brand: "salesforce",
	icon: "salesforce",
	// the paths it serves a store from, kept from its days as Demandware
	signals: [{ resource: /\/on\/demandware\.(?:static|store)\// }],
};
