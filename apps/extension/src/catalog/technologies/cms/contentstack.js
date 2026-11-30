export default {
	id: "contentstack",
	name: "Contentstack",
	website: "https://www.contentstack.com",
	category: "CMS",
	// images.contentstack.io, or eu-images.contentstack.com and the like,
	// then the stack's key, which starts with blt
	signals: [
		{
			resource:
				/(?:\/\/|%2F%2F)(?:[a-z]+-)?images\.contentstack\.(?:io|com)(?:\/|%2F)v3(?:\/|%2F)assets(?:\/|%2F)blt/,
		},
	],
};
