export default {
	id: "dropzone",
	name: "Dropzone",
	website: "https://www.dropzone.dev",
	npm: "dropzone",
	category: "JS library",
	signals: [
		{ js: "Dropzone.version", version: true },
		// the instance it keeps on each element it turns into a drop area
		{ domKey: "dropzone", exact: true },
	],
};
