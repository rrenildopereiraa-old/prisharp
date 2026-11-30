export default {
	id: "wpml",
	name: "WPML",
	website: "https://wpml.org",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ meta: ["generator", /^WPML ver:([\d.]+)/] },
		{ resource: /\/wp-content\/plugins\/sitepress-multilingual-cms\// },
	],
};
