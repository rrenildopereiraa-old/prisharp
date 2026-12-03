export default {
	id: "wasp",
	name: "Wasp",
	website: "https://wasp.sh",
	category: "App framework",
	signals: [
		// the data a Wasp app's server rendering hands to the page
		{ js: "__WASP_SSR_DATA__" },
	],
};
