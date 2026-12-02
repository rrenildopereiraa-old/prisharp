export default {
	id: "cloudflare-web-analytics",
	name: "Cloudflare Web Analytics",
	website: "https://www.cloudflare.com/web-analytics",
	category: "Analytics",
	brand: "cloudflare",
	icon: "cloudflare",
	signals: [{ resource: /static\.cloudflareinsights\.com\/beacon/ }],
};
