export default {
	id: "maplibre",
	name: "MapLibre GL",
	website: "https://maplibre.org",
	npm: "maplibre-gl",
	category: "Maps",
	signals: [
		// the box it draws its map in; Mapbox GL, which it forked from, writes
		// mapboxgl- instead
		{ dom: ".maplibregl-map" },
		{ resource: /\/maplibre-gl@(\d+\.\d+\.\d+)\/dist\/maplibre-gl/ },
		// the license line its build puts first, which names its version
		{
			script: /maplibre-gl-js\/blob\/v(\d+\.\d+\.\d+)\/LICENSE\.txt/,
			label: "MapLibre GL's license banner",
		},
	],
};
