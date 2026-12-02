export default {
	id: "google-ads",
	name: "Google Ads",
	website: "https://ads.google.com",
	category: "Ads & tags",
	brand: "google",
	// the conversion it records, by the account's id
	signals: [
		{
			resource:
				/\/\/googleads\.g\.doubleclick\.net\/pagead\/viewthroughconversion\/\d+\//,
		},
	],
};
