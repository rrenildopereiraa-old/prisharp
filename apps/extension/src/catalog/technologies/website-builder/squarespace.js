export default {
	id: "squarespace",
	name: "Squarespace",
	website: "https://www.squarespace.com",
	category: "Website builder",
	signals: [
		{ js: "Static.SQUARESPACE_CONTEXT" },
		// followed by the site's own name, so a page quoting the line
		// isn't taken for one
		{
			html: /<!-- This is Squarespace\. -->\s*<!-- [\w.-]+ -->/,
			label: "<!-- This is Squarespace. -->",
		},
		// its image host, which any site can link to
		{ resource: /\/\/static1\.squarespace\.com\//, weight: 50 },
	],
};
