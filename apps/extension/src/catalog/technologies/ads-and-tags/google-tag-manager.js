export default {
	id: "google-tag-manager",
	name: "Google Tag Manager",
	website: "https://tagmanager.google.com",
	category: "Ads & tags",
	brand: "google",
	icon: "googletagmanager",
	signals: [
		{ resource: /googletagmanager\.com\/gtm\.js/ },
		{ js: "google_tag_manager" },
	],
};
