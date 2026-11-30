export default {
	id: "animejs",
	name: "Anime.js",
	website: "https://animejs.com",
	npm: "animejs",
	category: "JS library",
	signals: [
		// version 4 lists each copy that loads, version 3 sets anime
		{ js: "AnimeJS.0.version", version: true },
		{ js: "anime.version", version: true },
	],
};
