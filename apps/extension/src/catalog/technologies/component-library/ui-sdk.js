export default {
	id: "ui-sdk",
	name: "UI SDK",
	website: "https://ui-sdk.dev",
	category: "Component library",
	signals: [
		// the key it keeps its stylesheets under, in its code for every
		// framework
		{
			script: /Symbol\.for\(["'`]ui-sdk\.styles@1["'`]\)/,
			label: "@ui-sdk/core's stylesheet key",
		},
		// the live regions it announces changes in
		{ dom: "[data-ui-sdk-announcer]" },
	],
};
