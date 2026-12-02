export default {
	id: "leptos",
	name: "Leptos",
	website: "https://leptos.dev",
	category: "App framework",
	signals: [
		// set by the script Leptos streams in to hand server data to the page
		{ js: "__RESOURCE_RESOLVERS" },
		// what it wraps each island in, in its islands mode
		{ dom: "leptos-island" },
	],
};
