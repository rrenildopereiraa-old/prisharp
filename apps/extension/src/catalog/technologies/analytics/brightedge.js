export default {
	id: "brightedge",
	name: "BrightEdge",
	website: "https://www.brightedge.com",
	category: "Analytics",
	// its search tools, which change a page's links and structured data
	signals: [
		{
			resource:
				/\/\/cdn\.bc0a\.com\/autopilot\/|\/\/schema-cf\.bc0a\.com\/corejs\/|\/\/marvel-b\d-cdn\.bc0a\.com\/marvel\.js/,
		},
	],
};
