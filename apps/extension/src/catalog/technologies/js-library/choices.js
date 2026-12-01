export default {
	id: "choices",
	name: "Choices.js",
	website: "https://choices-js.github.io/Choices/",
	npm: "choices.js",
	category: "JS library",
	signals: [
		{ js: "Choices.version", version: true },
		// the wrapper it puts around each select it replaces
		{ dom: ".choices[data-type] > .choices__inner" },
	],
};
