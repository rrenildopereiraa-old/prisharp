export default {
	id: "docsify",
	name: "Docsify",
	website: "https://docsify.js.org",
	npm: "docsify",
	category: "Site generator",
	signals: [
		{ js: "Docsify.version", version: true },
		// the settings a page gives it before it loads
		{ js: "$docsify" },
	],
};
