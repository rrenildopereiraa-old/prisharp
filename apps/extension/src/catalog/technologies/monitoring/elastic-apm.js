export default {
	id: "elastic-apm",
	name: "Elastic APM",
	website:
		"https://www.elastic.co/observability/application-performance-monitoring",
	category: "Monitoring",
	icon: "elastic",
	signals: [
		{ js: "elasticApm.serviceFactory" },
		{ resource: /elastic-apm-rum(?:\.umd)?(?:\.min)?\.js/ },
	],
};
