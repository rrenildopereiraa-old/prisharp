export default {
	id: "lodash",
	name: "Lodash",
	website: "https://lodash.com",
	npm: "lodash",
	category: "JS library",
	signals: [
		// Underscore has never left 1.x, so a `_.VERSION` of 2 or more is
		// Lodash, even a custom build without the functions below
		{ js: "_.VERSION", value: /^(?:[2-9]|\d{2,})\./, version: true },
		// flatMapDeep is Lodash's own: Underscore has no such function
		{ js: "_.flatMapDeep" },
	],
};
