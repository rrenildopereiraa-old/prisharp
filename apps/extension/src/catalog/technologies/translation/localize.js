export default {
	id: "localize",
	name: "Localize",
	website: "https://localizejs.com",
	category: "Translation",
	signals: [
		{
			resource:
				/\/\/(?:global\.localizecdn|cdn\.localizejs)\.com\/localize\.js/,
		},
		{ js: "Localize.getLanguage" },
	],
};
