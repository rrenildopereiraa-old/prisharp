export default {
	id: "storyblok",
	name: "Storyblok",
	website: "https://www.storyblok.com",
	category: "CMS",
	// a.storyblok.com, or a-us. and the like in other regions
	signals: [
		{
			resource:
				/(?:\/\/|%2F%2F)a(?:-[a-z]{2})?\.storyblok\.com(?:\/|%2F)f(?:\/|%2F)\d+(?:\/|%2F)/,
		},
	],
};
