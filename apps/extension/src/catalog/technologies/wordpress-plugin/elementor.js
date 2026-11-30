export default {
	id: "elementor",
	name: "Elementor",
	website: "https://elementor.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	// Each plugin here loads its files from its own folder under
	// /wp-content/plugins/, which no other plugin uses.
	signals: [
		// its own styles and scripts carry the plugin's version
		{
			resource:
				/\/wp-content\/plugins\/elementor\/assets\/(?:css|js)\/[^?]+\?ver=([\d.]+)/,
		},
		{ resource: /\/wp-content\/plugins\/elementor\// },
		{ dom: "[data-elementor-type]" },
		{ js: "elementorFrontend" },
	],
};
