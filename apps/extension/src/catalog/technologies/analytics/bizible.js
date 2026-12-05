export default {
	id: "bizible",
	name: "Bizible",
	website: "https://business.adobe.com/products/marketo/bizible.html",
	category: "Analytics",
	icon: "adobe",
	// its tracking script, and the visits it sends
	signals: [{ resource: /\/\/cdn\.bizib(?:le|ly)\.com\// }],
};
