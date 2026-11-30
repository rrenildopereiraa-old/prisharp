export default {
	id: "wp-rocket",
	name: "WP Rocket",
	website: "https://wp-rocket.me",
	category: "WordPress plugin",
	icon: "wprocket",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/wp-rocket\// },
		// what it rewrites a script or image to, to load it late
		{
			dom: "script[type='rocketlazyloadscript'], [data-rocket-src], [data-rocket-defer]",
		},
		{ meta: ["generator", /^WP Rocket ([\d.]+)/] },
	],
};
