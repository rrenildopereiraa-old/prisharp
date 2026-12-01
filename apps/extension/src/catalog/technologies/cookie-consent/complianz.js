export default {
	id: "complianz",
	name: "Complianz",
	website: "https://complianz.io",
	category: "Cookie consent",
	signals: [
		// the settings its banner script reads, with the plugin's version
		{ js: "complianz.version", version: true },
		{ dom: "#cmplz-cookiebanner-container" },
		{ resource: /\/wp-content\/plugins\/complianz-gdpr(?:-premium)?\// },
	],
};
