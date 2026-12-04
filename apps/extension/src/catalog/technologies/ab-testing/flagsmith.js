export default {
	id: "flagsmith",
	name: "Flagsmith",
	website: "https://www.flagsmith.com",
	category: "A/B testing",
	// the global its JavaScript SDK registers itself on, by one of its methods
	signals: [{ js: "flagsmith.getFlags" }],
};
