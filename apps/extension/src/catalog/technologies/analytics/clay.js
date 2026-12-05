export default {
	id: "clay",
	name: "Clay",
	website: "https://www.clay.com",
	category: "Analytics",
	// its tracker, which names the company behind a visit
	signals: [
		{ resource: /\/\/(?:cdn|static)\.claydar\.com\/(?:releases\/|init\.)/ },
	],
};
