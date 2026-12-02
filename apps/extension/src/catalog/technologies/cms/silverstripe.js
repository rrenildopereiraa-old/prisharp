export default {
	id: "silverstripe",
	name: "Silverstripe",
	website: "https://www.silverstripe.org",
	category: "CMS",
	signals: [
		{ meta: ["generator", /^Silverstripe CMS ([\d.]+)/i] },
		// the folder Silverstripe exposes theme and module files from, each
		// with the time it last changed
		{ resource: /\/_resources\/(?:themes|vendor|app)\/[^?#]*\?m=\d{10}/ },
	],
};
