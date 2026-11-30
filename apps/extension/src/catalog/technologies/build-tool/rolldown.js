export default {
	id: "rolldown",
	name: "Rolldown",
	website: "https://rolldown.rs",
	npm: "rolldown",
	category: "Build tool",
	requires: ["vite"],
	// Vite 8 builds with Rolldown and minifies with Oxc, which writes the
	// same polyfill with template literals.
	signals: [
		{
			script: /createElement\(`link`\)\.relList/,
			label: "the polyfill, minified by Oxc",
		},
	],
};
