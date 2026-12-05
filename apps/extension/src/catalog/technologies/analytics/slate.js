export default {
	id: "slate",
	name: "Slate",
	website: "https://technolutions.com",
	category: "Analytics",
	// the visits its admissions system counts, and its embedded forms
	signals: [
		{ resource: /\/\/(?:[\w-]+\.)*technolutions\.net\/(?:ping|register\/)/ },
	],
};
