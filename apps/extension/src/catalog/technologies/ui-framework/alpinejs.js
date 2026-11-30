export default {
	id: "alpinejs",
	name: "Alpine.js",
	website: "https://alpinejs.dev",
	npm: "alpinejs",
	category: "UI framework",
	signals: [
		{ js: "Alpine.version", version: true },
		{ dom: "[x-data]", weight: 50 },
	],
};
