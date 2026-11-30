export default {
	id: "vue",
	name: "Vue",
	website: "https://vuejs.org",
	npm: "vue",
	category: "UI framework",
	signals: [
		{ dom: "[data-v-app]", prop: "__vue_app__.version" },
		{ js: "__VUE__" },
		{ domKey: "__vue_app__" },
		{
			script: /\.__vue_app__\s*=\s*[\w$]/,
			label: "app.__vue_app__ set on mount",
		},
		{ domKey: "__vue__" },
	],
};
