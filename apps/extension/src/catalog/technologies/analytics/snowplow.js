export default {
	id: "snowplow",
	name: "Snowplow",
	website: "https://snowplow.io",
	category: "Analytics",
	signals: [
		// where its snippet queues the name the tracker answers to
		{ js: "GlobalSnowplowNamespace" },
		// the banner atop sp.js, which sites mostly host themselves
		{
			script: /Web analytics for Snowplow v(\d+\.\d+\.\d+)/,
			label: "Web analytics for Snowplow",
		},
	],
};
