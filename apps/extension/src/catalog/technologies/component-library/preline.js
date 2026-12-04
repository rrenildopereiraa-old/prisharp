export default {
	id: "preline",
	name: "Preline",
	website: "https://preline.co",
	npm: "preline",
	category: "Component library",
	signals: [
		// Preline 2 and later: the object its plugins all hang from
		{ js: "HSStaticMethods" },
		// earlier versions: two of its plugins, each named HS*
		{ js: "HSDropdown", weight: 50 },
		{ js: "HSCollapse", weight: 50 },
		// the license comment its build keeps in a bundle, right before its code
		{
			script: /preline\.js\.LICENSE\.txt \*\/\s*[!(]/,
			label: "preline.js.LICENSE.txt",
		},
	],
};
