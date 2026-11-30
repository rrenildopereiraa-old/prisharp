export default {
	id: "yandex-metrica",
	name: "Yandex Metrica",
	website: "https://metrica.yandex.com",
	category: "Analytics",
	signals: [
		// tag.js, and watch.js before it
		{ resource: /mc\.yandex\.[a-z.]+\/metrika\/(?:tag|watch)\w*\.js/ },
		{ js: "Ya.Metrika2" },
		{ js: "Ya.Metrika" },
	],
};
