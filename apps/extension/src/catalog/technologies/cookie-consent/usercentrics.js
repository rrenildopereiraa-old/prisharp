export default {
	id: "usercentrics",
	name: "Usercentrics",
	website: "https://usercentrics.com",
	category: "Cookie consent",
	signals: [
		{ resource: /\/\/(?:web\.cmp|app)\.usercentrics\.eu\// },
		{ js: "UC_UI" },
	],
};
