export default {
	id: "sortablejs",
	name: "SortableJS",
	website: "https://sortablejs.github.io/Sortable/",
	npm: "sortablejs",
	category: "JS library",
	signals: [
		{ js: "Sortable.version", version: true },
		// the key it keeps each list's instance under: "Sortable" and the
		// time it loaded
		{ domKey: "Sortable1" },
	],
};
