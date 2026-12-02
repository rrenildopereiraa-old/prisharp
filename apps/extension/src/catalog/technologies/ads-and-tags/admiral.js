export default {
	id: "admiral",
	name: "Admiral",
	website: "https://www.getadmiral.com",
	category: "Ads & tags",
	// Its tag loads from a domain that changes from site to site, such as
	// castlereach.com or worldrealize.com, and those domains don't let a page
	// read the tag as text.
	signals: [
		// the function its loader puts on window, once its tag has run
		{ js: "admiral.loaded" },
		// the settings its tag carries, where the tag can be read: its own
		// name, then the site's property key
		{
			script: /["'`]admiral["'`]\s*,\s*\w+\s*:\s*["'`]A-[0-9A-F]{16,}-\d+["'`]/,
			label: "its tag's settings",
		},
	],
};
