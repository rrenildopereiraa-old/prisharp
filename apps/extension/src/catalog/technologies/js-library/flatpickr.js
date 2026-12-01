export default {
	id: "flatpickr",
	name: "Flatpickr",
	website: "https://flatpickr.js.org",
	npm: "flatpickr",
	category: "JS library",
	signals: [
		// the instance it keeps on each input it turns into a date picker
		{ domKey: "_flatpickr", exact: true },
		{ dom: ".flatpickr-calendar" },
		{ js: "flatpickr.l10ns" },
	],
};
