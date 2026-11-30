export default {
	id: "godaddy",
	name: "GoDaddy",
	website: "https://www.godaddy.com",
	category: "Hosting platform",
	// Websites + Marketing, GoDaddy's site builder, serves its images and
	// scripts from GoDaddy's own wsimg.com
	signals: [
		{ meta: ["generator", /Go Daddy Website Builder/] },
		{ resource: /^https:\/\/(?:img\d*|isteam)\.wsimg\.com\// },
	],
};
