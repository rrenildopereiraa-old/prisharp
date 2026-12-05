export default {
	id: "exoclick",
	name: "ExoClick",
	website: "https://www.exoclick.com",
	category: "Ads & tags",
	// its ad and pop-under scripts, from either of its two hosts
	signals: [
		{
			resource:
				/\/\/a\.(?:magsrv|pemsrv)\.com\/(?:ad-provider|popunder\d*)\.js/,
		},
	],
};
