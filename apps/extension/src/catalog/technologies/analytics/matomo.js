export default {
	id: "matomo",
	name: "Matomo",
	website: "https://matomo.org",
	category: "Analytics",
	signals: [
		// the tracker, which still answers to Piwik, its old name
		{ js: "Matomo.getAsyncTrackers" },
		{ js: "Piwik.getAsyncTrackers" },
		{
			script: /\/\*!!\s*\*\s*(?:Matomo|Piwik) - free\/libre analytics platform/,
			label: "Matomo - free/libre analytics platform",
		},
		{ resource: /cdn\.matomo\.cloud\// },
		// the queue its snippet fills before the tracker loads, which
		// trackers forked from Piwik use too
		{ js: "_paq", weight: 50 },
	],
};
