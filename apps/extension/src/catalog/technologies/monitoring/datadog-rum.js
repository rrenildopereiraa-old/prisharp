export default {
	id: "datadog-rum",
	name: "Datadog",
	website: "https://www.datadoghq.com",
	category: "Monitoring",
	icon: "datadog",
	// its browser SDKs: RUM, and Logs, which some sites load alone
	signals: [
		{ js: "DD_RUM.version", version: true },
		{ js: "DD_LOGS.version", version: true },
		{ resource: /datadoghq-browser-agent\.com|browser-intake-datadoghq/ },
	],
};
