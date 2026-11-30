export default {
	id: "underscore",
	name: "Underscore.js",
	website: "https://underscorejs.org",
	npm: "underscore",
	category: "JS library",
	icon: "underscoredotjs",
	// Lodash sets `_.VERSION` too, and has runInContext where Underscore
	// does not. A custom Lodash build may leave runInContext out, but
	// its version is 2 or more, and Underscore's has always been 1.x.
	unless: [{ js: "_.runInContext" }],
	signals: [{ js: "_.VERSION", value: /^1\./, version: true }],
};
