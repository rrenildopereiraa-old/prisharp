export default {
	id: "bulma",
	name: "Bulma",
	website: "https://bulma.io",
	npm: "bulma",
	category: "CSS framework",
	signals: [
		{ css: /bulma\.io v([\d.]+)/ },
		{ css: /--bulma-(?:scheme|primary|control)-/ },
	],
};
