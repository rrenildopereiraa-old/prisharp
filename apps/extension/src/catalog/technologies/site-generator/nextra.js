export default {
	id: "nextra",
	name: "Nextra",
	website: "https://nextra.site",
	npm: "nextra",
	category: "Site generator",
	implies: ["nextjs"],
	signals: [{ css: /--nextra-(?:navbar-height|primary-hue|bg)/ }],
};
