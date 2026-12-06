export default {
	id: "adjust",
	name: "Adjust",
	website: "https://www.adjust.com",
	category: "Analytics",
	// its tracker links, which a site uses to send visitors to its app
	signals: [
		{ dom: "a[href*='app.adjust.com/'], a[href*='.adj.st/']" },
		{ js: "Adjust.initSdk" },
	],
};
