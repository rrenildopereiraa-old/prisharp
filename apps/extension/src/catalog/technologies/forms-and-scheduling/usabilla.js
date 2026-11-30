export default {
	id: "usabilla",
	name: "Usabilla",
	website: "https://www.surveymonkey.com/usabilla/",
	category: "Forms & scheduling",
	signals: [
		{ resource: /\/\/w\.usabilla\.com\/[\da-f]+\.js/ },
		{ js: "usabilla_live" },
	],
};
