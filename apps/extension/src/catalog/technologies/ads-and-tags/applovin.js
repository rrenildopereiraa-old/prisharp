export default {
	id: "applovin",
	name: "AppLovin",
	website: "https://www.applovin.com",
	category: "Ads & tags",
	// its Axon pixel and the scripts it adds
	signals: [
		{
			resource: /\/\/s\.axon\.ai\/pixel\.js|\/\/b\.applovin\.com\/v\d+\/pixel/,
		},
	],
};
