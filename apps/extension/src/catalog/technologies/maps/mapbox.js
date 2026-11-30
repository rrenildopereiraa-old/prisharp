export default {
	id: "mapbox",
	name: "Mapbox",
	website: "https://www.mapbox.com",
	npm: "mapbox-gl",
	category: "Maps",
	signals: [
		// the box Mapbox GL draws its map in
		{ dom: ".mapboxgl-map" },
		// the styles, tiles and fonts it asks its own API for
		{ resource: /\/\/api\.mapbox\.com\/(?:styles|v4|fonts)\// },
	],
};
