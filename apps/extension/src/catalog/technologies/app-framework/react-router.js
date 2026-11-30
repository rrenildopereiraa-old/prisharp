export default {
	id: "react-router",
	name: "React Router",
	website: "https://reactrouter.com",
	npm: "react-router",
	category: "App framework",
	implies: ["react"],
	signals: [
		{ js: "__reactRouterContext" },
		{ js: "__reactRouterManifest" },
		{ js: "__reactRouterVersion", version: true },
	],
};
