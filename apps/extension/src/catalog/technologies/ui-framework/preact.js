export default {
	id: "preact",
	name: "Preact",
	website: "https://preactjs.com",
	npm: "preact",
	category: "UI framework",
	signals: [
		// the tree render() keeps on the element it renders into, under the
		// short name Preact's build gives `_children`
		{ domKey: "__k", exact: true },
		// Preact 8 kept each element's props under this key
		{ domKey: "__preactattr_" },
	],
};
