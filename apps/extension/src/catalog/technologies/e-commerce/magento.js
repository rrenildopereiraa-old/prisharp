export default {
	id: "magento",
	name: "Magento",
	website: "https://business.adobe.com/products/magento/magento-commerce.html",
	category: "E-commerce",
	icon: "adobe",
	signals: [
		// the folder it deploys a theme's files to, stamped with the deploy
		{ resource: /\/static\/version\d+\/frontend\// },
		// or without the stamp, then a module of Magento's own
		{
			resource: /\/static\/frontend\/[\w-]+\/[\w-]+\/[\w-]+\/Magento_\w+\//,
		},
	],
};
