export default {
	id: "fresh",
	name: "Fresh",
	website: "https://fresh.deno.dev",
	category: "App framework",
	implies: ["preact"],
	signals: [
		// the cache key Fresh adds to the address of each static file
		{ resource: /[?&]__frsh_c=/ },
		// the keys of its islands, and the state Fresh 1 sends with them
		{ dom: "[data-frsh-key], script#__FRSH_STATE" },
	],
};
