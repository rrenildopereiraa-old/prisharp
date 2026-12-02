export default {
	id: "adobe-target",
	name: "Adobe Target",
	website: "https://business.adobe.com/products/target/adobe-target.html",
	category: "A/B testing",
	brand: "adobe",
	icon: "adobe",
	signals: [
		// at.js, and the offers it asks the site's Target account for
		{ js: "adobe.target.VERSION", version: true },
		{ resource: /\/\/[\w-]+\.tt\.omtrdc\.net\/rest\/v1\/delivery/ },
	],
};
