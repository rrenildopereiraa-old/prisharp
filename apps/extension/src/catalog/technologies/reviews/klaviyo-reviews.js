export default {
	id: "klaviyo-reviews",
	name: "Klaviyo Reviews",
	website: "https://www.klaviyo.com/products/reviews",
	category: "Reviews",
	brand: "klaviyo",
	icon: "klaviyo",
	signals: [
		// the flag its Shopify app block sets on every page of a shop
		{ html: /klaviyoReviewsProductDesignMode\s*=/ },
	],
};
