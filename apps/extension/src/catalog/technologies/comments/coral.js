export default {
	id: "coral",
	name: "Coral",
	website: "https://coralproject.net",
	category: "Comments",
	signals: [
		{ resource: /\/\/[\w-]+\.coral\.coralproject\.net\// },
		{ js: "Coral.createStreamEmbed" },
	],
};
