export default {
	id: "naive-ui",
	name: "Naive UI",
	website: "https://www.naiveui.com",
	npm: "naive-ui",
	category: "Component library",
	implies: ["vue"],
	signals: [
		// the styles it writes at runtime, each tagged with its component
		{ dom: "style[cssr-id^='n-']" },
		// the tag it puts its styles after, when a site places it
		{ dom: "meta[name='naive-ui-style']" },
	],
};
