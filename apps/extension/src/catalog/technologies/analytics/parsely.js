export default {
	id: "parsely",
	name: "Parse.ly",
	website: "https://www.parse.ly",
	category: "Analytics",
	signals: [
		{ js: "PARSELY.version", version: true },
		{ resource: /cdn\.parsely\.com\/keys\/|\/\/p1\.parsely\.com\// },
	],
};
