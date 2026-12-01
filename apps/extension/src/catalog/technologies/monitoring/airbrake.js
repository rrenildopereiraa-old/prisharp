export default {
	id: "airbrake",
	name: "Airbrake",
	website: "https://www.airbrake.io",
	category: "Monitoring",
	signals: [
		{ js: "Airbrake.Notifier" },
		{ resource: /\/\/api\.airbrake\.io\/api\/v3\/projects\// },
		{ resource: /\/@airbrake\/browser(?:@(\d+\.\d+\.\d+))?(?:\/|$)/ },
	],
};
