export default {
	id: "turnstile",
	name: "Cloudflare Turnstile",
	website:
		"https://www.cloudflare.com/application-services/products/turnstile/",
	icon: "cloudflare",
	category: "Bot protection",
	signals: [
		{ resource: /challenges\.cloudflare\.com\/turnstile\// },
		{ js: "turnstile.render" },
	],
};
