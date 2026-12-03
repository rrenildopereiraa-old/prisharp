export default {
	id: "mailchimp",
	name: "Mailchimp",
	website: "https://mailchimp.com",
	category: "Email & push",
	// the script a site's account loads for its pop-up forms and tracking
	signals: [{ resource: /\/\/chimpstatic\.com\/mcjs-connected\/js\/users\// }],
};
