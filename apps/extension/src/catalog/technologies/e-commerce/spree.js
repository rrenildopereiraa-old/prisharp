export default {
	id: "spree",
	name: "Spree",
	website: "https://spreecommerce.org",
	category: "E-commerce",
	signals: [
		// where Spree stores product and category images
		{ resource: /\/spree\/(?:products|taxons)\// },
	],
};
