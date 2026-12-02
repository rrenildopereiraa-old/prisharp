export default {
	id: "sylius",
	name: "Sylius",
	website: "https://sylius.com",
	category: "E-commerce",
	signals: [
		// the live components of its shop, in Sylius 2
		{ dom: '[data-live-name-value^="sylius_shop:"]' },
		// the cart button of its default shop theme, in Sylius 1
		{ dom: "#sylius-cart-button" },
	],
};
