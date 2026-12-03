export default {
	id: "cmdk",
	name: "cmdk",
	website: "https://cmdk.paco.me",
	npm: "cmdk",
	category: "UI widget",
	signals: [
		// the event it fires when an item is chosen, which its code names
		// beside its own selectors, so it shows before a menu is opened
		{ script: /["'`]cmdk-item-select["'`]/, label: "cmdk's select event" },
		// a menu it has drawn
		{ dom: "[cmdk-root]" },
	],
};
