export default {
	id: "chartjs",
	name: "Chart.js",
	website: "https://www.chartjs.org",
	npm: "chart.js",
	category: "JS library",
	signals: [
		{ js: "Chart.version", version: true },
		// the key it keeps its chart under on each canvas it draws in
		{ domKey: "$chartjs", exact: true },
	],
};
