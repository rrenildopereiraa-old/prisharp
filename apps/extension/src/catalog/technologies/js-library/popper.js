export default {
	id: "popper",
	name: "Popper",
	website: "https://popper.js.org",
	npm: "@popperjs/core",
	category: "JS library",
	signals: [
		{ script: /@popperjs\/core v(\d+\.\d+\.\d+)/ },
		{ js: "Popper.createPopper" },
		// Popper 1
		{ js: "Popper.Defaults" },
		// on a tooltip or menu while it is open
		{ attrPrefix: "data-popper-" },
	],
};
