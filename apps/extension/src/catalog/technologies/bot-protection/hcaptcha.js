export default {
	id: "hcaptcha",
	name: "hCaptcha",
	website: "https://www.hcaptcha.com",
	category: "Bot protection",
	signals: [
		{ resource: /\/\/(?:js\.|newassets\.)?hcaptcha\.com\// },
		{ js: "hcaptcha.render" },
	],
};
