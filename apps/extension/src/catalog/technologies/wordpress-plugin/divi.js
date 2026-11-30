export default {
	id: "divi",
	name: "Divi",
	website: "https://www.elegantthemes.com/gallery/divi/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	// a theme, with the builder of the same name inside it
	signals: [
		{ resource: /\/wp-content\/themes\/Divi\// },
		{ meta: ["generator", /^Divi v\.([\d.]+)/] },
	],
};
