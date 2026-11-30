export default {
	id: "intercom",
	name: "Intercom",
	website: "https://www.intercom.com",
	category: "Customer support",
	signals: [
		{ resource: /widget\.intercom\.io\/widget\/|js\.intercomcdn\.com\// },
		{ js: "intercomSettings" },
	],
};
