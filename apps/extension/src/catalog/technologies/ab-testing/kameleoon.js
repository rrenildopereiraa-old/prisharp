export default {
	id: "kameleoon",
	name: "Kameleoon",
	website: "https://www.kameleoon.com",
	category: "A/B testing",
	signals: [
		// its engine, from a host named after the site's own code
		{ resource: /\/\/\w+\.kameleoon\.io\/engine\.js/ },
		{ js: "Kameleoon.API.Core" },
	],
};
