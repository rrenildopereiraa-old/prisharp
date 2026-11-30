export default {
	id: "tom-select",
	name: "Tom Select",
	website: "https://tom-select.js.org",
	npm: "tom-select",
	category: "UI widget",
	signals: [
		// the instance it keeps on each select it replaces
		{ domKey: "tomselect", exact: true },
		{ dom: ".ts-wrapper > .ts-control" },
		{ js: "TomSelect.define" },
	],
};
