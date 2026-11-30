export default {
	id: "new-relic",
	name: "New Relic",
	website: "https://newrelic.com/platform/browser-monitoring",
	category: "Monitoring",
	icon: "newrelic",
	signals: [
		// the agent and its loader both keep their state here
		{ js: "NREUM" },
		// the agent's own files carry its version, as nr-spa-1.324.1.min.js
		{
			resource:
				/js-agent\.newrelic\.com\/nr-[a-z-]*?(\d+\.\d+\.\d+)(?:\.min)?\.js/,
		},
		{
			resource:
				/js-agent\.newrelic\.com\/|\/\/bam(?:-cell)?\.(?:eu01\.)?nr-data\.net\//,
		},
	],
};
