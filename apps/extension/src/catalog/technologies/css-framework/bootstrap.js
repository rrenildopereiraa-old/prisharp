export default {
	id: "bootstrap",
	name: "Bootstrap",
	website: "https://getbootstrap.com",
	npm: "bootstrap",
	category: "CSS framework",
	brand: "bootstrap",
	signals: [
		{ css: /Bootstrap\s+v([\d.]+)/ },
		// its stylesheet by its own name, when the stylesheet isn't read
		{ resource: /\/bootstrap(?:\.min)?\.css(?:\?|$)/ },
		{ js: "bootstrap.Tooltip.VERSION", version: true },
	],
};
