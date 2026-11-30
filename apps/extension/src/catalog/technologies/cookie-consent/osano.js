export default {
	id: "osano",
	name: "Osano",
	website: "https://www.osano.com",
	category: "Cookie consent",
	signals: [
		// its banner, by the customer's id and the site's
		{ resource: /\/\/cmp\.osano\.com\/[\w-]+\/[\w-]+\/osano\.js/ },
		{ js: "Osano" },
	],
};
