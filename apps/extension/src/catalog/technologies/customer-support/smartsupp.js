export default {
	id: "smartsupp",
	name: "Smartsupp",
	website: "https://www.smartsupp.com",
	category: "Customer support",
	signals: [
		// the site's key its snippet hands the chat
		{ js: "_smartsupp.key" },
		{ resource: /smartsuppchat\.com\/loader\.js/ },
	],
};
