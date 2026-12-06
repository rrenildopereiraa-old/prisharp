export default {
	id: "ispot",
	name: "iSpot.tv",
	website: "https://www.ispot.tv",
	category: "Ads & tags",
	// its pixel, which ties site visits to TV ads
	signals: [{ resource: /\/\/pt\.ispot\.tv\/v\d+\/TC-/ }],
};
