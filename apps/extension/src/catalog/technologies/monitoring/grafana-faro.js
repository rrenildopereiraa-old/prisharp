export default {
	id: "grafana-faro",
	name: "Grafana Faro",
	website: "https://grafana.com/oss/faro",
	category: "Monitoring",
	icon: "grafana",
	signals: [
		{ js: "faro.api" },
		{ resource: /faro-collector-[\w-]+\.grafana\.net\// },
	],
};
