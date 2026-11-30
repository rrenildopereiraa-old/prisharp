export default {
	id: "rudderstack",
	name: "RudderStack",
	website: "https://www.rudderstack.com",
	category: "Analytics",
	signals: [
		{ js: "RudderStackGlobals" },
		{
			resource: /cdn\.rudderlabs\.com\/|api\.rudderstack\.com\/sourceConfig/,
		},
	],
};
