export default {
	id: "segment",
	name: "Segment",
	website: "https://segment.com",
	category: "Analytics",
	// analytics.js, and the settings it fetches for its source
	signals: [
		{
			resource: /\/\/cdn\.segment\.com\/(?:analytics\.js\/v1|v1\/projects)\//,
		},
	],
};
