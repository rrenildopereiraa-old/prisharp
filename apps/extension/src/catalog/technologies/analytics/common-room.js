export default {
	id: "common-room",
	name: "Common Room",
	website: "https://www.commonroom.io",
	category: "Analytics",
	// its signals script, from a path with the site's id
	signals: [
		{ resource: /\/\/cdn\.cr-relay\.com\/v\d+\/site\/[\w-]+\/signals\.js/ },
	],
};
