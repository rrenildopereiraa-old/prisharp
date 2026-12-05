export default {
	id: "consentmanager",
	name: "Consentmanager",
	website: "https://www.consentmanager.net",
	category: "Cookie consent",
	// its consent banner, from one of its delivery hosts
	signals: [{ resource: /\/\/(?:[\w-]+\.)*consentmanager\.net\/delivery\// }],
};
