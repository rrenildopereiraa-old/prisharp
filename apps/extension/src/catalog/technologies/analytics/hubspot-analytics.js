export default {
	id: "hubspot-analytics",
	name: "HubSpot Analytics",
	website: "https://www.hubspot.com/products/marketing/analytics",
	category: "Analytics",
	brand: "hubspot",
	icon: "hubspot",
	signals: [
		// the queue its tracking code reads
		{ js: "_hsq" },
		{
			resource:
				/js\.hs-scripts\.com\/\d+\.js|js\.hs-analytics\.net\/analytics\//,
		},
	],
};
