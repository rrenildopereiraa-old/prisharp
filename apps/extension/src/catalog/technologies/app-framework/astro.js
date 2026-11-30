export default {
	id: "astro",
	name: "Astro",
	website: "https://astro.build",
	npm: "astro",
	category: "App framework",
	implies: ["vite"],
	signals: [
		{ meta: ["generator", /^Astro v?([\d.]+)/i] },
		{ dom: "astro-island, astro-slot" },
		{ resource: /\/_astro\// },
	],
};
