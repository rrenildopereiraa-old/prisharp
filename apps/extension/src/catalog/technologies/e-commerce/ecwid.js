export default {
	id: "ecwid",
	name: "Ecwid",
	website: "https://www.ecwid.com",
	category: "E-commerce",
	signals: [
		{ js: "Ecwid.getOwnerId" },
		{ resource: /\/\/app\.ecwid\.com\/script\.js/ },
	],
};
