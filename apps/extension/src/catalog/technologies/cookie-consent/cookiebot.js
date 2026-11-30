export default {
	id: "cookiebot",
	name: "Cookiebot",
	website: "https://www.cookiebot.com",
	category: "Cookie consent",
	signals: [
		{ resource: /\/\/consent\.cookiebot\.(?:com|eu)\// },
		{ js: "Cookiebot.renew" },
		{ dom: "#CybotCookiebotDialog" },
	],
};
