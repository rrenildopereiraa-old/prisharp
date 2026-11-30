export default {
	id: "cookiefirst",
	name: "CookieFirst",
	website: "https://cookiefirst.com",
	category: "Cookie consent",
	signals: [
		{ resource: /\/\/consent\.cookiefirst\.com\// },
		{ js: "CookieFirst" },
	],
};
