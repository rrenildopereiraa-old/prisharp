export default {
	id: "unocss",
	name: "UnoCSS",
	website: "https://unocss.dev",
	npm: "unocss",
	category: "CSS framework",
	// the variables its preflight resets and its utilities read
	signals: [
		{
			css: /--un-(?:content|rotate|ring-width|shadow|bg-opacity|border-opacity|text-opacity):/,
		},
	],
};
