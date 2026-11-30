export default {
	id: "yummacss",
	name: "Yumma CSS",
	website: "https://yummacss.com",
	npm: "yummacss",
	category: "CSS framework",
	signals: [
		{ file: "/yumma.config.mjs", content: /yummacss/ },
		{ file: "/yummacss.config.mjs", content: /yummacss/ },
		// Property initials, a colon, value initials: no other framework
		// generates `.d\:f{display:flex}`.
		{
			css: /\.(?:d\\:(?:f|g|b|if|none)\{display|ai\\:c\{align-items|jc\\:(?:sb|c)\{justify-content)/,
		},
		{
			classes: [
				"d:f",
				"d:g",
				"d:if",
				"ai:c",
				"jc:sb",
				"jc:c",
				"fd:c",
				"fw:500",
				"fw:600",
				"c:p",
				"w:100%",
				"td:none",
			],
			min: 2,
		},
	],
};
