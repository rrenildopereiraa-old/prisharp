export default {
	id: "react",
	name: "React",
	website: "https://react.dev",
	npm: "react",
	category: "UI framework",
	signals: [
		{ domKey: "__reactFiber$" },
		{ domKey: "__reactContainer$" },
		{ domKey: "_reactRootContainer" },
		// The same keys, as react-dom builds them in its bundle.
		{
			script: /["'`]__react(?:Fiber|Container)\$["'`]\s*\+/,
			label: "react-dom's __reactFiber$ key",
		},
		{ js: "React.version", version: true },
	],
};
