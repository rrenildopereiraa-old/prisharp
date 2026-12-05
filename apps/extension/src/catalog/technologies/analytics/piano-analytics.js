export default {
	id: "piano-analytics",
	name: "Piano Analytics",
	website: "https://piano.io/product/analytics",
	category: "Analytics",
	// its tag, once AT Internet's
	signals: [
		{
			resource:
				/\/\/tag\.aticdn\.net\/(?:piano-analytics\.js|[\w-]+\/smarttag\.js)/,
		},
	],
};
