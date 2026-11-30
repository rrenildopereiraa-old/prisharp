export default {
	id: "plausible",
	name: "Plausible",
	website: "https://plausible.io",
	icon: "plausibleanalytics",
	category: "Analytics",
	signals: [
		{ resource: /plausible\.io\/(?:js|api)/ },
		// the classes that name its custom events, kept when its script is
		// served from the site's own domain
		{ dom: "[class*='plausible-event-name=']" },
	],
};
