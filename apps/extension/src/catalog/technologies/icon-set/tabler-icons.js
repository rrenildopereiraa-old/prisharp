export default {
	id: "tabler-icons",
	name: "Tabler Icons",
	website: "https://tabler.io/icons",
	npm: "@tabler/icons",
	category: "Icon set",
	signals: [
		{ dom: "svg.tabler-icon" },
		// the webfont: <i class="ti ti-home">
		{ dom: "i.ti[class*='ti-']" },
		{ css: /font-family:\s*["']?tabler-icons/ },
	],
};
