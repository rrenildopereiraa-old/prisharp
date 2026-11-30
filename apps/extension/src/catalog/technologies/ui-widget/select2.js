export default {
	id: "select2",
	name: "Select2",
	website: "https://select2.org",
	npm: "select2",
	category: "UI widget",
	implies: ["jquery"],
	// SelectWoo, WooCommerce's fork, answers to the same plugin name and
	// writes the same classes
	unless: [{ js: "jQuery.fn.selectWoo" }],
	signals: [
		{
			script: /\/\*!\s*(?:\*\s*)?Select2 (\d+\.\d+\.\d+)/,
			label: "Select2 banner",
		},
		{ js: "jQuery.fn.select2.defaults" },
		// on each select it replaces, since Select2 4
		{ dom: "select.select2-hidden-accessible" },
	],
};
