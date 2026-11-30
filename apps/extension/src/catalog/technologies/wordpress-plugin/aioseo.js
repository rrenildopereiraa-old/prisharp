export default {
	id: "aioseo",
	name: "All in One SEO",
	website: "https://aioseo.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{
			html: /<!-- All in One SEO (?:Pro )?([\d.]+) - aioseo\.com -->/,
			label: "All in One SEO's comment in the page's head",
		},
		{ meta: ["generator", /^All in One SEO (?:Pro )?\(AIOSEO\) ([\d.]+)/] },
	],
};
