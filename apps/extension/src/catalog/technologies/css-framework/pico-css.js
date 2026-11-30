export default {
	id: "pico-css",
	name: "Pico CSS",
	website: "https://picocss.com",
	npm: "@picocss/pico",
	category: "CSS framework",
	signals: [
		{ css: /Pico CSS ✨ v([\d.]+)/ },
		// its variables, which every rule reads
		{ css: /--pico-(?:font-family|line-height|spacing|border-radius):/ },
	],
};
