export default {
	id: "growthbook",
	name: "GrowthBook",
	website: "https://www.growthbook.io",
	category: "A/B testing",
	signals: [
		// the client its script-tag bundle makes, with the SDK's version
		{ js: "_growthbook.version", version: true },
		{ resource: /@growthbook\/growthbook\/dist\/bundles\/auto/ },
	],
};
