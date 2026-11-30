export default {
	id: "didomi",
	name: "Didomi",
	website: "https://www.didomi.io",
	category: "Cookie consent",
	signals: [
		// the host its SDK loads from
		{ resource: /\/\/sdk\.privacy-center\.org\// },
		{ js: "Didomi.getUserStatus" },
		{ dom: "#didomi-host" },
	],
};
