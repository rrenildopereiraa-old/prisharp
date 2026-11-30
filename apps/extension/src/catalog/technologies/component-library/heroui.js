export default {
	id: "heroui",
	name: "HeroUI",
	website: "https://www.heroui.com",
	npm: "@heroui/react",
	category: "Component library",
	implies: ["react"],
	signals: [
		// HeroUI 3's stylesheet, by selectors only it writes
		{ css: /\.list-box-item__indicator|\.scroll-shadow--hide-scrollbar/ },
		// HeroUI 2, and NextUI as it was named before 2025
		{ css: /--(?:heroui|nextui)-(?:font-size|radius|background|primary)/ },
	],
};
