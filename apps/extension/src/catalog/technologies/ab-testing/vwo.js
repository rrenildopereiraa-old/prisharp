export default {
	id: "vwo",
	name: "VWO",
	website: "https://vwo.com",
	category: "A/B testing",
	signals: [
		// the account id its snippet sets
		{ js: "_vwo_acc_id" },
		{ resource: /dev\.visualwebsiteoptimizer\.com\// },
	],
};
