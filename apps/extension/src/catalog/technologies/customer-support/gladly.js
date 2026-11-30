export default {
	id: "gladly",
	name: "Gladly",
	website: "https://www.gladly.ai",
	category: "Customer support",
	signals: [
		{ resource: /\/\/cdn\.gladly\.com\/chat-sdk\// },
		{ js: "Gladly.init" },
	],
};
