export default {
	id: "pirsch",
	name: "Pirsch",
	website: "https://pirsch.io",
	category: "Analytics",
	// its tracking script
	signals: [
		{
			resource:
				/\/\/api\.pirsch\.io\/pirsch(?:-extended|-events|-sessions)?\.js/,
		},
	],
};
