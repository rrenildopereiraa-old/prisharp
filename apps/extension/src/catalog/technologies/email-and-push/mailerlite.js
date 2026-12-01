export default {
	id: "mailerlite",
	name: "MailerLite",
	website: "https://www.mailerlite.com",
	category: "Email & push",
	signals: [
		// the script its forms and pop-ups load
		{ resource: /\/\/assets\.mailerlite\.com\/js\/universal\.js/ },
		{ js: "ml.fn.renderPopupsAndPromotions" },
	],
};
