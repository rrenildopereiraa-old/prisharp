export default {
	id: "cloudflare-zaraz",
	name: "Cloudflare Zaraz",
	website: "https://www.cloudflare.com/application-services/products/zaraz/",
	category: "Ads & tags",
	icon: "cloudflare",
	signals: [{ resource: /\/cdn-cgi\/zaraz\// }, { js: "zarazData" }],
};
