export default {
	id: "openweb",
	name: "OpenWeb",
	website: "https://www.openweb.com",
	category: "Comments",
	// once Spot.IM, and still served from its address. Its ad exchange
	// answers other sites' auctions, so only the launcher counts.
	signals: [{ resource: /\/\/launcher\.spot\.im\/spot\/sp_\w+/ }],
};
