export default {
	id: "facebook-pixel",
	name: "Facebook Pixel",
	website: "https://www.facebook.com/business/tools/meta-pixel",
	category: "Ads & tags",
	icon: "meta",
	signals: [
		// fbevents.js writes its version over the snippet's 2.0
		{ js: "fbq.version", version: true },
		{
			resource:
				/connect\.facebook\.net\/[\w-]+\/fbevents\.js|connect\.facebook\.net\/signals\/config\//,
		},
	],
};
