export default {
	id: "chakra-ui",
	name: "Chakra UI",
	website: "https://chakra-ui.com",
	npm: "@chakra-ui/react",
	category: "Component library",
	icon: "chakraui",
	implies: ["react"],
	signals: [
		{ css: /--chakra-(?:colors|space|sizes|radii|fontSizes)-/ },
		{
			classes: [
				"chakra-button",
				"chakra-stack",
				"chakra-text",
				"chakra-heading",
				"chakra-container",
				"chakra-link",
				"chakra-icon",
			],
			min: 2,
		},
	],
};
