export default {
	id: "appcues",
	name: "Appcues",
	website: "https://www.appcues.com",
	category: "Product tours",
	signals: [
		{ resource: /\/\/fast\.appcues\.com\/\d+\.js/ },
		{ js: "Appcues.identify" },
	],
};
