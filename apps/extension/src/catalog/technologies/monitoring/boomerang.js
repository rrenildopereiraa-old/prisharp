export default {
	id: "boomerang",
	name: "Boomerang",
	website: "https://akamai.github.io/boomerang/",
	category: "Monitoring",
	icon: "akamai",
	signals: [
		{ js: "BOOMR.version", version: true },
		// the queue its loader snippet sets up before the script arrives
		{ js: "BOOMR_mq" },
	],
};
