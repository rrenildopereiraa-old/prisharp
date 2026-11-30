export default {
	id: "fullstory",
	name: "FullStory",
	website: "https://www.fullstory.com",
	category: "Analytics",
	signals: [
		// the name its snippet keeps the recorder under
		{ js: "_fs_namespace" },
		{
			resource:
				/edge\.(?:staging\.)?fullstory\.com\/s\/fs\.js|\/\/rs\.(?:staging\.)?fullstory\.com\/rec\//,
		},
	],
};
