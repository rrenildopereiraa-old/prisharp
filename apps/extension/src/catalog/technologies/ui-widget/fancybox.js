export default {
	id: "fancybox",
	name: "FancyBox",
	website: "https://fancyapps.com/fancybox/",
	npm: "@fancyapps/ui",
	category: "UI widget",
	signals: [
		// fancyBox 2 and 3, a jQuery plugin
		{ js: "jQuery.fancybox.version", version: true },
		// Fancybox 4 onwards, part of @fancyapps/ui
		{ js: "Fancybox.version", version: true },
		// its stylesheet, which a bundled Fancybox 4 onwards still ships
		{ css: /\.fancybox__container\b/ },
	],
};
