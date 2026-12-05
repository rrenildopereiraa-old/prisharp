export default {
	id: "adobe-web-sdk",
	name: "Adobe Experience Platform Web SDK",
	website:
		"https://experienceleague.adobe.com/en/docs/experience-platform/web-sdk/home",
	category: "Analytics",
	icon: "adobe",
	// the calls it makes to Adobe's Edge Network, on its host or on a site's own name there
	signals: [{ resource: /\/\/(?:edge|[\w-]+\.data)\.adobedc\.net\/ee\// }],
};
