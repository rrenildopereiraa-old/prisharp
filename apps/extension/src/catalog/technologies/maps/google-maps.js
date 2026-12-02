export default {
	id: "google-maps",
	name: "Google Maps",
	website: "https://mapsplatform.google.com",
	category: "Maps",
	brand: "google",
	icon: "googlemaps",
	signals: [
		// the release of the Maps JavaScript API the page loaded
		{ js: "google.maps.version", version: true },
		{ resource: /\/\/maps\.googleapis\.com\/maps\/api\/js\b/ },
		// a map embedded as an iframe; a link to a place only points at
		// google.com/maps
		{ dom: "iframe[src*='google.com/maps/embed']" },
		{ resource: /\/\/(?:www\.|maps\.)?google\.com\/maps\/embed\b/ },
	],
};
