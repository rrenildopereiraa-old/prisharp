export default {
	id: "brevo",
	name: "Brevo",
	website: "https://www.brevo.com",
	category: "Email & push",
	signals: [
		{ resource: /sibautomation\.com\/sa\.js|\.sibforms\.com\/serve\// },
		{ js: "Brevo.identify" },
	],
};
