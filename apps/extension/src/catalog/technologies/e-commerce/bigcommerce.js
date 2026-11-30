export default {
	id: "bigcommerce",
	name: "BigCommerce",
	website: "https://www.bigcommerce.com",
	category: "E-commerce",
	signals: [
		// the store's own folder on BigCommerce's file host, s- and its hash
		{ resource: /\/\/cdn\d*\.bigcommerce\.com\/s-\w+\// },
		// what its Stencil themes hand their scripts
		{ js: "BCData" },
	],
};
