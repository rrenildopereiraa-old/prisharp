export default {
	id: "smartrecruiters",
	name: "SmartRecruiters",
	website: "https://www.smartrecruiters.com",
	category: "Hiring",
	signals: [
		{
			resource:
				/\/\/(?:www\.)?smartrecruiters\.com\/job-api\/public\/search\/widgets\//,
		},
		{ url: /^https:\/\/(?:jobs|careers)\.smartrecruiters\.com\// },
	],
};
