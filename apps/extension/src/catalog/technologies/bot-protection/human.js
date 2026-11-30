export default {
	id: "human",
	name: "HUMAN",
	website: "https://www.humansecurity.com",
	category: "Bot protection",
	// its sensor, loaded under the site's app id
	signals: [
		{
			resource:
				/\/\/client\.(?:px-cloud\.net|perimeterx\.net)\/PX\w+\/main\.min\.js/,
		},
		{ js: "_pxAppId" },
	],
};
