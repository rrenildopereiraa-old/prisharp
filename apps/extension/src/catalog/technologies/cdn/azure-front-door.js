export default {
	id: "azure-front-door",
	name: "Azure Front Door",
	website: "https://azure.microsoft.com/products/frontdoor",
	category: "CDN",
	brand: "microsoft",
	icon: "azure",
	signals: [{ header: ["x-azure-ref", /./] }],
};
