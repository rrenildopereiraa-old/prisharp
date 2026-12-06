export default {
	id: "silktide",
	name: "Silktide",
	website: "https://silktide.com",
	category: "Analytics",
	// its analytics script, named for the site's id
	signals: [{ resource: /\/\/analytics\.silktide\.com\/[\da-f]+\.js/ }],
};
