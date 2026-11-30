export default {
	id: "magnite",
	name: "Magnite",
	website: "https://www.magnite.com",
	category: "Ads & tags",
	// Demand Manager, the Prebid build Magnite hosts for each publisher.
	// Its bidder calls come from any auction, so they are not read.
	signals: [
		{ resource: /\/\/micro\.rubiconproject\.com\/prebid\/dynamic\/\d+\.js/ },
	],
};
