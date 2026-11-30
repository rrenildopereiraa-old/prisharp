export default {
	id: "isotope",
	name: "Isotope",
	website: "https://isotope.metafizzy.co",
	npm: "isotope-layout",
	category: "UI widget",
	signals: [
		{
			script: /Isotope PACKAGED v(\d+\.\d+\.\d+)/,
			label: "Isotope banner",
		},
		{ js: "Isotope.LayoutMode" },
		// Isotope 1, a jQuery plugin
		{ js: "jQuery.Isotope" },
	],
};
