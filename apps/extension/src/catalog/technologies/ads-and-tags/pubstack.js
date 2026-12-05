export default {
	id: "pubstack",
	name: "Pubstack",
	website: "https://www.pubstack.io",
	category: "Ads & tags",
	// its tag, loaded with the site's id, and the scripts it adds
	signals: [
		{
			resource:
				/\/\/boot\.pbstck\.com\/v\d+\/(?:tag|adm|user-sessions)\/|\/\/cdn\.pbstck\.com\/(?:collector|user-sessions)-/,
		},
	],
};
