export default {
	id: "tally",
	name: "Tally",
	website: "https://tally.so",
	category: "Forms & scheduling",
	signals: [
		{ js: "Tally.openPopup" },
		{ resource: /tally\.so\/widgets\/embed\.js|\/\/tally\.so\/embed\// },
	],
};
