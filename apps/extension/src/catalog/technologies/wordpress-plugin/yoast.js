export default {
	id: "yoast",
	name: "Yoast SEO",
	website: "https://yoast.com/product/yoast-seo-wordpress/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		// the comment it writes around its tags, with its version
		{
			html: /<!-- This site is optimized with the Yoast SEO (?:Premium )?plugin v([\d.]+) - https:\/\/yoast\.com\//,
			label: "Yoast's comment in the page's head",
		},
		{ dom: "script.yoast-schema-graph" },
	],
};
