export default {
	id: "primevue",
	name: "PrimeVue",
	website: "https://primevue.org",
	npm: "primevue",
	category: "Component library",
	// PrimeVue, PrimeReact and PrimeNG share their class and attribute
	// names, so each is the one for the framework the page runs
	requires: ["vue"],
	signals: [{ dom: ".p-component, [data-pc-name]" }],
};
