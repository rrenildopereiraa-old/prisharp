export default {
	id: "fred",
	name: "Fred",
	website: "https://github.com/mdn/fred",
	category: "Site generator",
	// MDN's frontend, which took over from Yari and bundles it: its theme
	// switch and search, drawn as its own custom elements
	signals: [{ dom: "mdn-color-theme, mdn-search-modal" }],
};
