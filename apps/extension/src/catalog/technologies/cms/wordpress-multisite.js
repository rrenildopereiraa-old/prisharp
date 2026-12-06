export default {
	id: "wordpress-multisite",
	name: "WordPress Multisite",
	website: "https://wordpress.org/documentation/article/create-a-network/",
	category: "CMS",
	brand: "wordpress",
	icon: "wordpress",
	implies: ["wordpress"],
	// each site in a network keeps its uploads under its number
	signals: [{ resource: /\/wp-content\/uploads\/sites\/\d+\// }],
};
