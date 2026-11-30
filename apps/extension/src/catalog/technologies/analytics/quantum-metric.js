export default {
	id: "quantum-metric",
	name: "Quantum Metric",
	website: "https://www.quantummetric.com",
	category: "Analytics",
	signals: [
		{
			resource:
				/\/\/cdn\.quantummetric\.com\/(?:qscripts|network-interceptor)\//,
		},
		{ js: "QuantumMetricAPI" },
	],
};
