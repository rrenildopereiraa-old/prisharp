export default {
	id: "google-publisher-tag",
	name: "Google Publisher Tag",
	website: "https://developers.google.com/publisher-tag",
	category: "Ads & tags",
	brand: "google",
	icon: "googlelogo",
	signals: [
		{
			resource:
				/securepubads\.g\.doubleclick\.net\/tag\/js\/gpt\.js|googletagservices\.com\/tag\/js\/gpt\.js/,
		},
		{ js: "googletag.apiReady" },
	],
};
