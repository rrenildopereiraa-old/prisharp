export default {
	id: "mithril",
	name: "Mithril",
	website: "https://mithril.js.org",
	npm: "mithril",
	category: "UI framework",
	signals: [
		{ js: "m.redraw.sync" },
		{ resource: /\/mithril@(\d+\.\d+\.\d+)\/mithril(?:\.min)?\.js/ },
		// one of its error messages, which bundles keep
		{
			script: /["'`]m\.mount expects a component, not a vnode\.["'`]/,
			label: "Mithril's message for m.mount",
		},
	],
};
