export default {
	id: "bazaarvoice",
	name: "Bazaarvoice",
	website: "https://www.bazaarvoice.com",
	category: "Reviews",
	// the deployment the site's account publishes, also through a Shopify proxy
	signals: [{ resource: /apps\.bazaarvoice\.com\/deployments\/[\w-]+\// }],
};
