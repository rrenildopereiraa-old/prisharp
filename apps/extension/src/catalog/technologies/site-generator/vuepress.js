export default {
	id: "vuepress",
	name: "VuePress",
	website: "https://vuepress.vuejs.org",
	npm: "vuepress",
	category: "Site generator",
	icon: "vue",
	implies: ["vue"],
	signals: [{ meta: ["generator", /^VuePress ([\w.-]+)/i] }],
};
