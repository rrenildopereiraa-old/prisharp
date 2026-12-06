export default {
	id: "ip-api",
	name: "ip-api",
	website: "https://ip-api.com",
	category: "Backend",
	// the lookup a page makes to place its visitor by IP address
	signals: [{ resource: /\/\/(?:pro\.)?ip-api\.com\/json/ }],
};
