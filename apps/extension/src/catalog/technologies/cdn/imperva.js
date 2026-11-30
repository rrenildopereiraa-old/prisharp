export default {
	id: "imperva",
	name: "Imperva",
	website: "https://www.imperva.com",
	category: "CDN",
	signals: [
		{ header: ["x-cdn", /^(?:Imperva|Incapsula)/] },
		{ header: ["x-iinfo", /./] },
	],
};
