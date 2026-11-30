export default {
	id: "olark",
	name: "Olark",
	website: "https://www.olark.com",
	category: "Customer support",
	signals: [
		{ js: "olark.configure" },
		{ resource: /static\.olark\.com\/jsclient\/loader/ },
	],
};
