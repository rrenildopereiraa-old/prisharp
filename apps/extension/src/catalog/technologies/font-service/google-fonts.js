export default {
	id: "google-fonts",
	name: "Google Fonts",
	website: "https://fonts.google.com",
	icon: "google",
	category: "Font service",
	brand: "google",
	signals: [
		{ resource: /fonts\.(?:googleapis|gstatic)\.com\/./ },
		// an @font-face of the site's own pointing at Google's font files
		{ css: /url\(["']?https:\/\/fonts\.gstatic\.com\/s\// },
	],
};
