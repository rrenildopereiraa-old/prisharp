export default {
	id: "mantine",
	name: "Mantine",
	website: "https://mantine.dev",
	npm: "@mantine/core",
	category: "Component library",
	implies: ["react"],
	signals: [
		{ dom: "html[data-mantine-color-scheme]" },
		{ css: /--mantine-(?:color|spacing|radius|font-size)-/ },
	],
};
