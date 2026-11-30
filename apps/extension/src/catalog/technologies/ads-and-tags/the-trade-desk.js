export default {
	id: "the-trade-desk",
	name: "The Trade Desk",
	website: "https://www.thetradedesk.com",
	category: "Ads & tags",
	// its universal pixel, which a site loads itself; a bid in an auction
	// doesn't count
	signals: [{ resource: /\/\/js\.adsrvr\.org\/up_loader\./ }],
};
