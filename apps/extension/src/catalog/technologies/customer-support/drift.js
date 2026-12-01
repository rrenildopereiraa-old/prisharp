export default {
	id: "drift",
	name: "Drift",
	website: "https://www.salesloft.com/platform/drift",
	category: "Customer support",
	signals: [
		{ resource: /js\.driftt\.com\/include\// },
		{ js: "drift.embedId" },
	],
};
