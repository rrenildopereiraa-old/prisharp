export default {
	id: "trackjs",
	name: "TrackJS",
	website: "https://trackjs.com",
	category: "Monitoring",
	signals: [
		{ js: "TrackJS.version", version: true },
		{ resource: /cdn\.trackjs\.com\/agent\/|usage\.trackjs\.com\// },
	],
};
