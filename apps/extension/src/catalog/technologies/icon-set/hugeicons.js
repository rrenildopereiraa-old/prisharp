export default {
	id: "hugeicons",
	name: "Hugeicons",
	website: "https://hugeicons.com",
	npm: "@hugeicons/core-free-icons",
	category: "Icon set",
	// its markup is a plain 24px SVG; its component keeps this prop name
	signals: [
		{
			script: /disableSecondaryOpacity\s*[:=]/,
			label: "the disableSecondaryOpacity prop",
		},
	],
};
