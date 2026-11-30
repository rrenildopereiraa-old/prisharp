export default {
	id: "flickity",
	name: "Flickity",
	website: "https://flickity.metafizzy.co",
	npm: "flickity",
	category: "UI widget",
	signals: [
		{
			script: /Flickity PACKAGED v(\d+\.\d+\.\d+)/,
			label: "Flickity banner",
		},
		{ js: "Flickity.Cell" },
		// the class it adds to each carousel it starts
		{ dom: ".flickity-enabled" },
	],
};
