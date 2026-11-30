export default {
	id: "speedcurve",
	name: "SpeedCurve",
	website: "https://www.speedcurve.com",
	category: "Monitoring",
	signals: [
		// the error queue its snippet sets up for lux.js
		{ js: "LUX_ae" },
		{ resource: /cdn(?:-dev)?\.speedcurve\.com\/js\/lux\.js/ },
	],
};
