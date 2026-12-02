export default {
	id: "craft-cms",
	name: "Craft CMS",
	website: "https://craftcms.com",
	category: "CMS",
	icon: "craftcms",
	signals: [
		{ header: ["x-powered-by", /\bCraft CMS\b/] },
		// where Craft publishes its asset bundles, a folder each, with the time
		// they were published
		{ resource: /\/cpresources\/[\w-]+\/[^?#]+\?v=\d{10}/ },
	],
};
