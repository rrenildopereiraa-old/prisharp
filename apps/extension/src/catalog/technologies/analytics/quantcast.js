export default {
	id: "quantcast",
	name: "Quantcast",
	website: "https://www.quantcast.com",
	category: "Analytics",
	// its own measurement tag; the pixels ad auctions call are not evidence
	signals: [{ resource: /\/\/(?:secure|edge)\.quantserve\.com\/quant\.js/ }],
};
