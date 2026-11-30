export default {
	id: "qualtrics",
	name: "Qualtrics",
	website: "https://www.qualtrics.com",
	category: "Forms & scheduling",
	// the survey popups a site runs, and the surveys it frames
	signals: [
		{
			resource:
				/\/\/(?:[\w-]+\.)?siteintercept\.qualtrics\.com\/|\/\/[\w-]+\.qualtrics\.com\/jfe\/form\//,
		},
		{ js: "QSI.API" },
	],
};
