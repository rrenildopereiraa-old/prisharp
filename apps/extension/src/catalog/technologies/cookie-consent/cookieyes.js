export default {
	id: "cookieyes",
	name: "CookieYes",
	website: "https://www.cookieyes.com",
	category: "Cookie consent",
	signals: [
		{ resource: /\/\/cdn-cookieyes\.com\// },
		// what its banner script sets, also from its WordPress plugin
		{ js: "getCkyConsent" },
		{ dom: ".cky-consent-container" },
	],
};
