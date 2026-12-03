export default {
	id: "petite-vue",
	name: "Petite-Vue",
	website: "https://github.com/vuejs/petite-vue",
	npm: "petite-vue",
	category: "UI framework",
	// it has no logo of its own, so it shows Vue's
	icon: "vue",
	// the global its browser build registers, by the function that starts it
	signals: [{ js: "PetiteVue.createApp" }],
};
