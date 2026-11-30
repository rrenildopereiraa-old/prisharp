export default {
	id: "starlight",
	name: "Starlight",
	website: "https://starlight.astro.build",
	npm: "@astrojs/starlight",
	category: "Site generator",
	icon: "astro",
	implies: ["astro"],
	signals: [{ meta: ["generator", /^Starlight v?([\d.]+)/i] }],
};
