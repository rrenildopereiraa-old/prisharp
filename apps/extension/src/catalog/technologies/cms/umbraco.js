export default {
	id: "umbraco",
	name: "Umbraco",
	website: "https://umbraco.com",
	category: "CMS",
	signals: [
		// the folder Umbraco's packages, such as Umbraco Forms, serve from
		{ resource: /\/App_Plugins\// },
		// its media library: a random 8-character folder per file, and a cache
		// key of 15 hex digits
		{
			resource:
				/\/media\/[a-z0-9]{8}\/[^/?#]+\?(?:[^#]*&)?v=[0-9a-f]{15}(?:&|$)/,
			label: "Umbraco's media library",
		},
		// Umbraco Engage, its analytics, calling home to the site
		{ resource: /\/umbraco\/engage\// },
	],
};
