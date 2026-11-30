export default {
	id: "iubenda",
	name: "iubenda",
	website: "https://www.iubenda.com",
	category: "Cookie consent",
	signals: [
		// its consent and policy scripts; a link to a policy on
		// iubenda.com loads none of them
		{ resource: /\/\/cdn\.iubenda\.com\// },
		{ js: "_iub.csConfiguration" },
		{ dom: "#iubenda-cs-banner" },
	],
};
