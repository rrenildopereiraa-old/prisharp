export default {
	id: "amp",
	name: "AMP",
	website: "https://amp.dev",
	category: "App framework",
	signals: [
		// the attribute every AMP page must carry, as a word or a bolt
		{ dom: "html[amp], html[\u26a1]" },
		// the release, which the runtime writes onto the page
		{ dom: "html[amp-version]", attr: "amp-version" },
		// the runtime itself; its components also load on pages that
		// aren't AMP, so only v0.js counts
		{ resource: /\/\/cdn\.ampproject\.org\/(?:lts\/)?v0\.m?js/ },
	],
};
