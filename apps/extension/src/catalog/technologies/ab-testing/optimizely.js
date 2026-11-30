export default {
	id: "optimizely",
	name: "Optimizely",
	website: "https://www.optimizely.com",
	category: "A/B testing",
	signals: [
		// the snippet for the site's project, named for its number
		{ resource: /cdn\.optimizely\.com\/js\/\d+\.js/ },
		{ js: "optimizely.initialized" },
	],
};
