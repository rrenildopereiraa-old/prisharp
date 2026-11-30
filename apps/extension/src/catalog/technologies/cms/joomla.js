export default {
	id: "joomla",
	name: "Joomla",
	website: "https://www.joomla.org",
	category: "CMS",
	signals: [
		{ meta: ["generator", /^Joomla!/] },
		{ js: "Joomla.getOptions" },
		// the options Joomla hands its scripts, since 3.7
		{ dom: "script.joomla-script-options" },
	],
};
