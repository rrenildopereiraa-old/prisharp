export default {
	id: "weglot",
	name: "Weglot",
	website: "https://www.weglot.com",
	category: "Translation",
	signals: [
		{ resource: /\/\/cdn\.weglot\.(?:com|us)\/weglot\.min\.js/ },
		{ js: "Weglot.getCurrentLang" },
	],
};
