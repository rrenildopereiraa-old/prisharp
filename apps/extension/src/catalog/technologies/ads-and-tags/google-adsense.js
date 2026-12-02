export default {
	id: "google-adsense",
	name: "Google AdSense",
	website: "https://adsense.google.com",
	category: "Ads & tags",
	brand: "google",
	icon: "googleadsense",
	// the script every AdSense ad unit loads, and the queue its units push to
	signals: [
		{
			resource:
				/\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js/,
		},
		{ js: "adsbygoogle.loaded" },
	],
};
