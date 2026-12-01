export default {
	id: "slim-select",
	name: "SlimSelect",
	website: "https://slimselectjs.com",
	npm: "slim-select",
	category: "UI widget",
	signals: [
		// the box it draws for each select, tied to its list by an ss- id
		{ dom: ".ss-main[data-id^='ss-']" },
	],
};
