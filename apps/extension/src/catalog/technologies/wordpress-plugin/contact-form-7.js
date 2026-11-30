export default {
	id: "contact-form-7",
	name: "Contact Form 7",
	website: "https://contactform7.com",
	category: "WordPress plugin",
	icon: "contactform7",
	implies: ["wordpress"],
	signals: [
		{
			resource: /\/wp-content\/plugins\/contact-form-7\/[^?]+\?ver=([\d.]+)/,
		},
		{ resource: /\/wp-content\/plugins\/contact-form-7\// },
	],
};
