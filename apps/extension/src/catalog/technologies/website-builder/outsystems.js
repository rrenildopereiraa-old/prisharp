export default {
	id: "outsystems",
	name: "OutSystems",
	website: "https://www.outsystems.com",
	category: "Website builder",
	signals: [
		// its runtime scripts, served from each app's own /scripts/
		{
			resource:
				/\/scripts\/OutSystems(?:ReactView|ReactWidgets|UI|ManifestLoader)?\.js/,
		},
		{ js: "OutSystemsDebugger", weight: 50 },
	],
};
