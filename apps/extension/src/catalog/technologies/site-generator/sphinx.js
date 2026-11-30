export default {
	id: "sphinx",
	name: "Sphinx",
	website: "https://www.sphinx-doc.org",
	category: "Site generator",
	// the scripts every page it builds loads from its _static folder
	signals: [
		{ resource: /\/_static\/(?:documentation_options|sphinx_highlight)\.js/ },
	],
};
