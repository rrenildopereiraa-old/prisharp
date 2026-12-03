export default {
	id: "buttercms",
	name: "ButterCMS",
	website: "https://buttercms.com",
	category: "CMS",
	signals: [
		// the CDN ButterCMS serves a site's uploaded media from
		{ resource: /^https:\/\/cdn\.buttercms\.com\/[A-Za-z0-9]{20}(?:$|\?)/ },
	],
};
