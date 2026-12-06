export default {
	id: "digioh",
	name: "Digioh",
	website: "https://www.digioh.com",
	category: "Forms & scheduling",
	// its sign-up boxes, from a path with the site's id
	signals: [
		{
			resource:
				/\/\/www\.lightboxcdn\.com\/vendor\/[\w-]+\/(?:lightbox_\w+|user|main)\.js/,
		},
	],
};
