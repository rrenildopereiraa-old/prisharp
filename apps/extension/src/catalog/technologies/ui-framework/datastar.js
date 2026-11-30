export default {
	id: "datastar",
	name: "Datastar",
	website: "https://data-star.dev",
	category: "UI framework",
	signals: [
		{
			resource: /starfederation\/datastar|\/datastar(?:-core)?(?:\.min)?\.js/,
		},
		{ attrPrefix: "data-signals", weight: 50 },
		{ attrPrefix: "data-on:", weight: 50 },
	],
};
