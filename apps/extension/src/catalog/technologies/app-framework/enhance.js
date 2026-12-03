export default {
	id: "enhance",
	name: "Enhance",
	website: "https://enhance.dev",
	npm: "@enhance/ssr",
	category: "App framework",
	signals: [
		// the steps Enhance times for each page it renders
		{
			header: ["server-timing", /desc="enhance-(?:html|elements|api)"/],
			label: "Enhance's render timings",
		},
	],
};
