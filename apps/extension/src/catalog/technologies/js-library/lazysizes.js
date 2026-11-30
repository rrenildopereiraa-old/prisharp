export default {
	id: "lazysizes",
	name: "LazySizes",
	website: "https://github.com/aFarkas/lazysizes",
	npm: "lazysizes",
	category: "JS library",
	signals: [
		{ script: /\/\*! lazysizes - v(\d+\.\d+\.\d+)/ },
		{ js: "lazySizes.cfg" },
		// the class it moves an image to once loaded, which other loaders
		// borrow
		{ classes: ["lazyloaded"], weight: 50 },
	],
};
