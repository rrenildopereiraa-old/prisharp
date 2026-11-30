export default {
	id: "remix",
	name: "Remix",
	website: "https://remix.run",
	npm: "@remix-run/react",
	category: "App framework",
	implies: ["react"],
	signals: [{ js: "__remixContext" }, { js: "__remixManifest" }],
};
