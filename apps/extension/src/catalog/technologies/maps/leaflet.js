export default {
	id: "leaflet",
	name: "Leaflet",
	website: "https://leafletjs.com",
	npm: "leaflet",
	category: "Maps",
	signals: [
		{
			script:
				/Leaflet (\d+\.\d+\.\d+)(?:\+[\w.-]+)?, a JS library for interactive maps/,
			label: "Leaflet banner",
		},
		// the global its build sets; L is a short name, so it counts only
		// with a version, and only as half
		{ js: "L.version", value: /^\d+\.\d+\.\d+/, version: true, weight: 50 },
		// what it puts on a map it draws; its stylesheet alone puts none
		{
			classes: ["leaflet-container", "leaflet-pane", "leaflet-map-pane"],
			min: 2,
		},
	],
};
