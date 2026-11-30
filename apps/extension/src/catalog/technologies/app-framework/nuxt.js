export default {
	id: "nuxt",
	name: "Nuxt",
	website: "https://nuxt.com",
	npm: "nuxt",
	category: "App framework",
	implies: ["vue"],
	signals: [
		{ js: "__NUXT__" },
		{ dom: "#__NUXT_DATA__" },
		{ dom: "#__nuxt" },
		{ resource: /\/_nuxt\// },
	],
};
