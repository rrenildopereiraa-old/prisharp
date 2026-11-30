export default {
	id: "statsig",
	name: "Statsig",
	website: "https://statsig.com",
	category: "A/B testing",
	// the global its client registers itself on
	signals: [{ js: "__STATSIG__" }],
};
