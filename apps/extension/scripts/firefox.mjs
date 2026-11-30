// What the extension ships, and the Firefox build's manifest, shared by
// `pnpm zip` and prisharp.com's download so both ship the same thing.

/** The files and folders a build is made of. */
export const SHIPPED = ["manifest.json", "src", "assets"];

/** What catalog.js is generated from: the extension loads only catalog.js. */
const SOURCE_ONLY = ["src/catalog/categories.js", "src/catalog/technologies/"];

/** Whether a file under SHIPPED goes in a build, by its path from the root. */
export const shipped = (file) =>
	!SOURCE_ONLY.some((path) => file.startsWith(path));

/** Only Chrome needs these: they turn the toolbar icon with the color scheme. */
export const CHROME_ONLY = [
	"src/background/offscreen.html",
	"src/background/offscreen.js",
	"src/background/background.js",
];

/**
 * Firefox has no offscreen documents and no background service worker, but it
 * turns the toolbar icon with its theme by itself through `theme_icons`. Its
 * background is a plain script that only keeps the opt-in technology count on
 * the icon. AMO also asks for an ID and for what the extension collects:
 * nothing, since the count is worked out in the browser and sent nowhere.
 * `data_collection_permissions` needs Firefox 140.
 */
export const firefox = (manifest) => {
	const { background: _background, ...rest } = manifest;
	const { default_icon: _icon, ...action } = manifest.action;
	const tone = (name, size) => `assets/icons/action/${name}-${size}.png`;
	return {
		...rest,
		permissions: manifest.permissions.filter((name) => name !== "offscreen"),
		background: { scripts: ["src/background/count.js"], type: "module" },
		action: {
			// Without a default_icon, Firefox's own theme follows these icons
			// too. "light" shows on dark themes, "dark" on light ones.
			...action,
			theme_icons: [16, 32].map((size) => ({
				light: tone("dark", size),
				dark: tone("light", size),
				size,
			})),
		},
		browser_specific_settings: {
			gecko: {
				id: "prisharp@prisharp.com",
				strict_min_version: "140.0",
				data_collection_permissions: { required: ["none"] },
			},
		},
	};
};
