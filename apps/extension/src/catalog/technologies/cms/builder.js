export default {
	id: "builder",
	name: "Builder.io",
	website: "https://www.builder.io",
	category: "CMS",
	signals: [
		{
			resource:
				/(?:\/\/|%2F%2F)cdn\.builder\.io(?:\/|%2F)api(?:\/|%2F)v\d(?:\/|%2F)/,
		},
	],
};
