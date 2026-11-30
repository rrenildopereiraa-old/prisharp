export default {
	id: "medallia",
	name: "Medallia",
	website: "https://www.medallia.com",
	category: "Forms & scheduling",
	// the feedback forms a site's account publishes
	signals: [
		{
			resource:
				/\/\/resources\.digital-cloud(?:-[\w]+)?\.medallia\.(?:com|eu)\/\w+\/\d+\/onsite\/embed\.js/,
		},
		{ js: "KAMPYLE_ONSITE_SDK" },
	],
};
