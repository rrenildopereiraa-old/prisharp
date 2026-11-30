export default {
	id: "logrocket",
	name: "LogRocket",
	website: "https://logrocket.com",
	category: "Analytics",
	signals: [
		// what its script writes once it has started recording
		{ js: "_lr_loaded" },
		{
			resource:
				/cdn\.(?:logrocket\.io|lr-ingest\.(?:io|com)|lr-in\.com|lr-in-prod\.com|lgrckt-in\.com)\//,
		},
	],
};
