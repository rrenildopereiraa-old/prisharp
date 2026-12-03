export default {
	id: "here-maps",
	name: "HERE Maps",
	website: "https://www.here.com/developer/maps-api-for-javascript",
	category: "Maps",
	// its Maps API for JavaScript, with the version in the path
	signals: [
		{ resource: /\/\/js\.api\.here\.com\/v3\/(\d+\.\d+(?:\.\d+)*)\/mapsjs/ },
	],
};
