export default {
	id: "akamai-mpulse",
	name: "Akamai mPulse",
	website: "https://www.akamai.com/products/mpulse-real-user-monitoring",
	category: "Monitoring",
	brand: "akamai",
	icon: "akamai",
	// Boomerang, the timing script it loads with the site's key
	implies: ["boomerang"],
	signals: [{ resource: /\/\/s\.go-mpulse\.net\/boomerang\// }],
};
