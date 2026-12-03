export default {
	id: "cloudflare-stream",
	name: "Cloudflare Stream",
	website:
		"https://www.cloudflare.com/developer-platform/products/cloudflare-stream/",
	category: "Video player",
	brand: "cloudflare",
	icon: "cloudflare",
	// its embed player, and the videos a site's account serves
	signals: [
		{ resource: /\/\/embed\.cloudflarestream\.com\/embed\// },
		{
			resource: /\/\/customer-[a-z0-9]+\.cloudflarestream\.com\/[0-9a-f]{32}\//,
		},
		{ resource: /\/\/(?:iframe\.)?videodelivery\.net\/[0-9a-f]{32}\b/ },
	],
};
