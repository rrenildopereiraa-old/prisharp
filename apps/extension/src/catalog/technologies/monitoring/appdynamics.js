export default {
	id: "appdynamics",
	name: "AppDynamics",
	website: "https://www.splunk.com/en_us/appdynamics-joins-splunk.html",
	category: "Monitoring",
	icon: "splunk",
	// the settings its browser agent reads, and the agent itself
	signals: [
		{ js: "adrum-config.appKey" },
		{ resource: /\/\/cdn\.appdynamics\.com\/adrum\/adrum-(\d+\.\d+\.\d+)/ },
	],
};
