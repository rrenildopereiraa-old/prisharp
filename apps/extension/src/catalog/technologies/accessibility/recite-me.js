export default {
	id: "recite-me",
	name: "Recite Me",
	website: "https://reciteme.com",
	category: "Accessibility",
	// the button its embed code draws, which loads the toolbar on a click
	signals: [
		{ js: "_createReciteButton" },
		{ resource: /\/\/api\.reciteme\.com\/asset\/js\?key=/ },
	],
};
