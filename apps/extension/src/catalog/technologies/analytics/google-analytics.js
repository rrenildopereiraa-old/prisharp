export default {
	id: "google-analytics",
	name: "Google Analytics",
	website: "https://marketingplatform.google.com/about/analytics",
	category: "Analytics",
	brand: "google",
	signals: [
		{
			resource:
				/googletagmanager\.com\/gtag\/js|google-analytics\.com\/(?:analytics|g\/(?:s\/)?collect)|analytics\.google\.com\/g\/collect/,
		},
		// a GA4 hit sent through the site's own domain, by server-side tagging
		{ resource: /\/g\/collect\?v=2&tid=G-/ },
	],
};
