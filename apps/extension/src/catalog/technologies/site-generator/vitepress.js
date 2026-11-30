export default {
	id: "vitepress",
	name: "VitePress",
	website: "https://vitepress.dev",
	npm: "vitepress",
	category: "Site generator",
	icon: "vite",
	implies: ["vue", "vite"],
	signals: [
		{ meta: ["generator", /^VitePress v?([\d.]+)/i] },
		{ js: "__VP_HASH_MAP__" },
	],
};
