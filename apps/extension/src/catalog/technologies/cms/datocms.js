export default {
	id: "datocms",
	name: "DatoCMS",
	website: "https://www.datocms.com",
	category: "CMS",
	signals: [
		{
			resource:
				/(?:\/\/|%2F%2F)www\.datocms-assets\.com(?:\/|%2F)\d+(?:\/|%2F)/,
		},
	],
};
