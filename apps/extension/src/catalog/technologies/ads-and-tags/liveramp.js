export default {
	id: "liveramp",
	name: "LiveRamp",
	website: "https://liveramp.com",
	category: "Ads & tags",
	// Authenticated Traffic Solution, loaded from the site's own wrapper
	signals: [
		{
			resource:
				/\/\/(?:launchpad|ats)-wrapper\.privacymanager\.io\/(?:ats-modules\/)?[\w-]+\/(?:launchpad-liveramp|ats)\.js/,
		},
		{ resource: /\/\/ats\.rlcdn\.com\/ats\.js/ },
	],
};
