export default {
	id: "revslider",
	name: "Slider Revolution",
	website: "https://www.sliderrevolution.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/revslider\// },
		// the global of its seventh version, a short name alone
		{ js: "SR7", weight: 50 },
	],
};
