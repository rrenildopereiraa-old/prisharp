export default {
	id: "twemoji",
	name: "Twemoji",
	website: "https://github.com/jdecked/twemoji",
	npm: "@twemoji/api",
	category: "JS library",
	signals: [
		{ js: "twemoji.parse" },
		{ resource: /\/twemoji(?:\.min)?\.js(?:\?|$)/ },
	],
};
