export default {
	id: "mixpanel",
	name: "Mixpanel",
	website: "https://mixpanel.com",
	category: "Analytics",
	signals: [
		// the library writes this once it has loaded over its snippet
		{ js: "mixpanel.__loaded" },
		// its file on the CDN carries its version, as mixpanel-2.83.0.min.js
		{ resource: /cdn\.mxpnl\.com\/libs\/mixpanel-(\d+\.\d+\.\d+)/ },
		{ resource: /cdn\.mxpnl\.com\/libs\/|api-js\.mixpanel\.com\// },
	],
};
