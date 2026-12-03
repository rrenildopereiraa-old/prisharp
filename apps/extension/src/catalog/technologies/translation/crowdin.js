export default {
	id: "crowdin",
	name: "Crowdin",
	website: "https://crowdin.com",
	category: "Translation",
	signals: [
		// its Website Translator, the script that translates a page in the browser
		{
			resource:
				/\/\/(?:website|proxy)-translator\.app\.crowdin\.net\/assets\/proxy-translator\.js/,
		},
		// the list that script keeps of a page's strings, also when a site
		// serves the script from its own address
		{ js: "CROWDIN_CRAWLED_STRINGS" },
	],
};
