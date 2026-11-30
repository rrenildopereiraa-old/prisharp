export default {
	id: "pardot",
	name: "Pardot",
	website: "https://www.salesforce.com/marketing/b2b-automation/",
	category: "Analytics",
	icon: "salesforce",
	// Account Engagement's visit tracker, and the account it reports to
	signals: [
		{ resource: /\/\/pi\.pardot\.com\/pd\.js/ },
		{ js: "piAId", value: /^\d+$/ },
	],
};
