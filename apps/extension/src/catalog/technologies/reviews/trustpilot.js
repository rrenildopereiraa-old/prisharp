export default {
	id: "trustpilot",
	name: "Trustpilot",
	website: "https://www.trustpilot.com",
	category: "Reviews",
	signals: [
		{ js: "Trustpilot.loadFromElement" },
		{ resource: /widget\.trustpilot\.com\/bootstrap\// },
	],
};
