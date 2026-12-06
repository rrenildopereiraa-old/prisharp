export default {
	id: "smartocto",
	name: "Smartocto",
	website: "https://smartocto.com",
	category: "Analytics",
	// its newsroom analytics script
	signals: [
		{
			resource:
				/\/\/tentacles\.smartocto\.com\/ten\/|\/\/tracker\.smartocto\.com\/insights\.js/,
		},
	],
};
