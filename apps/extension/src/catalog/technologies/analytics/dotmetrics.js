export default {
	id: "dotmetrics",
	name: "DotMetrics",
	website: "https://www.dotmetrics.net",
	category: "Analytics",
	// its audience measurement script
	signals: [
		{
			resource:
				/\/\/(?:[\w-]+-)?script\.dotmetrics\.net\/(?:door\.js|Scripts\/)/,
		},
	],
};
