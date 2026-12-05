export default {
	id: "gemius",
	name: "Gemius",
	website: "https://www.gemius.com",
	category: "Analytics",
	// its counting script, from a host named after the site's country or panel
	signals: [
		{
			resource:
				/\/\/[\w-]+\.hit\.gemius\.pl\/(?:xgemius|gemiuslib)(?:\.min)?\.js/,
		},
	],
};
