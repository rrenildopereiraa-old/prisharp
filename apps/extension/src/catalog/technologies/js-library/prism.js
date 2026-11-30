export default {
	id: "prism",
	name: "Prism",
	website: "https://prismjs.com",
	npm: "prismjs",
	category: "JS library",
	signals: [
		{ js: "Prism.languages" },
		{
			dom: "pre[class*='language-'] .token, code[class*='language-'] .token",
		},
	],
};
