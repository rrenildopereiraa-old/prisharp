export default {
	id: "liveperson",
	name: "LivePerson",
	website: "https://www.liveperson.com",
	category: "Customer support",
	signals: [
		{ resource: /\/\/lptag\.liveperson\.net\/tag\/tag\.js/ },
		{ js: "lpTag.site", value: /^\d+$/ },
	],
};
