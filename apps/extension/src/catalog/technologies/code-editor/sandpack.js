export default {
	id: "sandpack",
	name: "Sandpack",
	website: "https://sandpack.codesandbox.io",
	npm: "@codesandbox/sandpack-react",
	category: "Code editor",
	icon: "codesandbox",
	signals: [
		// the bundler it runs the code in, on CodeSandbox's servers or a
		// copy of its own
		{
			resource:
				/\/\/\d+-\d+-\d+-sandpack\.codesandbox\.io\/|\/\/[\w-]+\.sandpack-bundler[\w-]*\.pages\.dev\//,
		},
		{ dom: ".sp-wrapper .sp-layout" },
	],
};
