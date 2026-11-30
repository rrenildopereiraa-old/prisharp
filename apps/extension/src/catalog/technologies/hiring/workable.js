export default {
	id: "workable",
	name: "Workable",
	website: "https://www.workable.com",
	category: "Hiring",
	signals: [
		{ resource: /\/\/apply\.workable\.com\/api\/v\d+\/widget\// },
		{ url: /^https:\/\/apply\.workable\.com\// },
	],
};
