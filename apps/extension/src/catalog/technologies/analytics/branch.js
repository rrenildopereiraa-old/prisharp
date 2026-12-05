export default {
	id: "branch",
	name: "Branch",
	website: "https://www.branch.io",
	category: "Analytics",
	// its web script, and the visits it sends
	signals: [
		{
			resource:
				/\/\/cdn\.branch\.io\/branch-[\w.-]+\.js|\/\/api\d*\.branch\.io\/v\d+\/(?:open|pageview)/,
		},
	],
};
