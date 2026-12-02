export default {
	id: "dioxus",
	name: "Dioxus",
	website: "https://dioxuslabs.com",
	category: "App framework",
	signals: [
		// what its WebAssembly loader puts on the page
		{ js: "__dx_mainWasm" },
		// how its bundler names each asset: -dxh and a hash
		{ resource: /-dxh[0-9a-f]{12,16}\.(?:js|wasm)(?:$|\?)/ },
	],
};
