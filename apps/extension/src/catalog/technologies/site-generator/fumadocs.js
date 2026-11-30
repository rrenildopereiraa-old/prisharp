export default {
	id: "fumadocs",
	name: "Fumadocs",
	website: "https://www.fumadocs.dev",
	npm: "fumadocs-ui",
	category: "Site generator",
	implies: ["react"],
	// the theme variables its UI writes: its colors since version 15,
	// and the layout sizes every version sets
	signals: [
		{
			css: /--color-fd-(?:background|primary|muted-foreground)|--fd-(?:nav-height|layout-width|sidebar-width)/,
		},
	],
};
