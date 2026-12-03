export default {
	id: "stackblitz",
	name: "StackBlitz",
	website: "https://stackblitz.com",
	npm: "@stackblitz/sdk",
	category: "Code editor",
	signals: [
		// a project it shows in a frame
		{ dom: 'iframe[src^="https://stackblitz.com/"]' },
		// its SDK, which opens a page's examples in it, bundled into a site's
		// code: the list of project templates it accepts, which minifiers keep
		{
			script:
				/["'`]angular-cli["'`],\s*["'`]create-react-app["'`],\s*["'`]html["'`],\s*["'`]javascript["'`],\s*["'`]node["'`],\s*["'`]polymer["'`]/,
			label: "its SDK's project templates",
		},
	],
};
