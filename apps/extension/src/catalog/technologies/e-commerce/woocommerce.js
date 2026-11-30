export default {
	id: "woocommerce",
	name: "WooCommerce",
	website: "https://woocommerce.com",
	category: "E-commerce",
	implies: ["wordpress"],
	// the plugin's own folder, which only it loads its files from
	signals: [{ resource: /\/wp-content\/plugins\/woocommerce\// }],
};
