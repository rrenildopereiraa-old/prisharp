export default {
	id: "datadog-rum",
	name: "Datadog RUM",
	website: "https://www.datadoghq.com/product/real-user-monitoring",
	category: "Monitoring",
	icon: "datadog",
	signals: [
		{ js: "DD_RUM.version", version: true },
		{ resource: /datadoghq-browser-agent\.com|browser-intake-datadoghq/ },
	],
};
