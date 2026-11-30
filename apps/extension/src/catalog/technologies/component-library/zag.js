export default {
	id: "zag",
	name: "Zag.js",
	website: "https://zagjs.com",
	npm: "@zag-js/core",
	category: "Component library",
	// the scope and part it names each element of a widget by, which Ark
	// UI and Chakra UI 3 write through it, with an id built from them and
	// the text direction. PrimeReact names its parts the same way, but
	// without either.
	signals: [{ dom: "[data-scope][data-part][dir][id*=':']" }],
};
