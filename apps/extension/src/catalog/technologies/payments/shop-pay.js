export default {
	id: "shop-pay",
	name: "Shop Pay",
	website: "https://shop.app/what-is-shop-pay",
	category: "Payments",
	icon: "shopify",
	// the session it checks for a returning buyer, and its sign-in frame
	signals: [{ resource: /\/\/shop\.app\/pay\/(?:session|hop)\b/ }],
};
