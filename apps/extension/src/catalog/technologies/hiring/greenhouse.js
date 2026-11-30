export default {
	id: "greenhouse",
	name: "Greenhouse",
	website: "https://www.greenhouse.com",
	category: "Hiring",
	// a job board embedded in the page, read from its API, or hosted
	signals: [
		{
			resource:
				/\/\/(?:job-)?boards(?:\.eu)?\.greenhouse\.io\/(?:embed\/job_board|[\w-]+\/?(?:\?|$))/,
		},
		{ resource: /\/\/(?:boards-)?api\.greenhouse\.io\/v1\/boards\// },
		{ url: /^https:\/\/(?:job-)?boards(?:\.eu)?\.greenhouse\.io\// },
	],
};
