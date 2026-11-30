export default {
	id: "quasar",
	name: "Quasar",
	website: "https://quasar.dev",
	npm: "quasar",
	category: "Component library",
	implies: ["vue"],
	signals: [
		{
			classes: [
				"q-layout",
				"q-page-container",
				"q-focus-helper",
				"q-btn__content",
				"q-toolbar",
			],
			min: 2,
		},
	],
};
