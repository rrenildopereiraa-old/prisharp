export default {
	id: "gatsby",
	name: "Gatsby",
	website: "https://www.gatsbyjs.com",
	npm: "gatsby",
	category: "App framework",
	implies: ["react"],
	signals: [
		{ dom: "#___gatsby" },
		{ meta: ["generator", /^Gatsby ([\d.]+)/i] },
	],
};
