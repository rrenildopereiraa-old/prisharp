export default {
	id: "solid",
	name: "Solid",
	website: "https://www.solidjs.com",
	npm: "solid-js",
	icon: "solidjs",
	category: "UI framework",
	signals: [
		// Hydration, and the event delegation every rendered app sets up.
		{ js: "_$HY" },
		{ js: "document._$DX_DELEGATE" },
		{ domKey: "$$click" },
		{
			script: /["'`]_\$DX_DELEGATE["'`]/,
			label: "solid-js/web's event delegation key",
		},
		// Solid 2 renamed both: handlers sit under _$$ on each element, and
		// it marks the element an event was handled for
		{ domKey: "_$$click", version: "2" },
		{
			script: /["'`]_\$SOLID_EVENT_OWNER["'`]/,
			label: "@solidjs/web's event owner key",
			version: "2",
		},
	],
};
