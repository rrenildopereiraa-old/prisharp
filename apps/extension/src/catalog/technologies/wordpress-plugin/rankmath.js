export default {
	id: "rankmath",
	name: "Rank Math",
	website: "https://rankmath.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{
			html: /<!-- Search Engine Optimization by Rank Math(?: PRO)? - https:\/\/rankmath\.com\/ -->/,
			label: "Rank Math's comment in the page's head",
		},
		{ dom: "script.rank-math-schema, script.rank-math-schema-pro" },
	],
};
