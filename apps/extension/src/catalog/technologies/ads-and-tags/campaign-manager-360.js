export default {
	id: "campaign-manager-360",
	name: "Campaign Manager 360",
	website: "https://marketingplatform.google.com/about/campaign-manager-360/",
	category: "Ads & tags",
	// a Floodlight activity, its conversion tag
	signals: [
		{
			resource:
				/\.fls\.doubleclick\.net\/activityi?;|\/\/ad\.doubleclick\.net\/activity;src=/,
		},
		// the Google tag loaded for a Floodlight configuration, DC-<id>
		{ resource: /googletagmanager\.com\/gtag\/js\?id=DC-\d+/ },
	],
};
