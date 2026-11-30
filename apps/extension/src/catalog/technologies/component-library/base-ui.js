export default {
	id: "base-ui",
	name: "Base UI",
	website: "https://base-ui.com",
	npm: "@base-ui/react",
	category: "Component library",
	signals: [
		// Triggers carry one at rest; open parts add more.
		{ attrPrefix: "data-base-ui-" },
		// What survives minifying: its error URL, passed to the function
		// that builds its errors, and its event helper.
		{
			script:
				/\(\s*["'`]https:\/\/base-ui\.com\/production-error["'`]|preventBaseUIHandler\s*[:=(]/,
			label: "Base UI's error URL or event helper",
		},
	],
};
