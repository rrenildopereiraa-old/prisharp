export default {
	id: "fontsource",
	name: "Fontsource",
	website: "https://fontsource.org",
	category: "Font service",
	signals: [
		// a font file as its packages name them, family, subset, weight and
		// style, which a bundler keeps and adds a hash to:
		// instrument-serif-latin-400-normal-DnYpCC2O.woff2,
		// geist-mono-latin-wght-normal.woff2
		{
			resource:
				/\/[a-z0-9]+(?:-[a-z0-9]+)*-(?:latin|latin-ext|cyrillic|cyrillic-ext|greek|greek-ext|vietnamese|hebrew|arabic|devanagari|thai|math|symbols|japanese|korean|chinese-simplified|chinese-traditional)-(?:[1-9]00|wght|opsz|slnt|wdth|standard|full)-(?:normal|italic)(?:-[A-Za-z0-9_-]{6,12})?\.woff2?(?:\?|$)/,
		},
		// its own CDN
		{ resource: /\/\/cdn\.jsdelivr\.net\/fontsource\/fonts\// },
		// the comment above each @font-face, when the build keeps comments
		{
			css: /\/\* [a-z0-9-]+-(?:latin|latin-ext|cyrillic|greek|vietnamese)-(?:[1-9]00|wght)-(?:normal|italic) \*\//,
		},
	],
};
