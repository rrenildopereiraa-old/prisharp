export default {
	id: "hubspot-forms",
	name: "HubSpot Forms",
	website: "https://www.hubspot.com/products/marketing/forms",
	category: "Forms & scheduling",
	brand: "hubspot",
	icon: "hubspot",
	signals: [
		{ js: "hbspt.forms" },
		{ resource: /js\.hsforms\.net\/forms\/|\.hsforms\.com\/embed\// },
	],
};
