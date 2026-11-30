export default {
	id: "sveltekit",
	name: "SvelteKit",
	website: "https://svelte.dev/docs/kit",
	npm: "@sveltejs/kit",
	category: "App framework",
	icon: "svelte",
	implies: ["svelte", "vite"],
	signals: [
		{ jsPrefix: "__sveltekit_" },
		{ resource: /\/_app\/immutable\// },
		{ dom: "[data-sveltekit-preload-data], [data-sveltekit-preload-code]" },
	],
};
