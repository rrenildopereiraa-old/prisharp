export default {
	id: "tippy",
	name: "Tippy.js",
	website: "https://atomiks.github.io/tippyjs/",
	npm: "tippy.js",
	category: "JS library",
	signals: [
		{ js: "tippy.version", version: true },
		// the instance it keeps on each element it gives a tooltip
		{ domKey: "_tippy", exact: true },
	],
};
