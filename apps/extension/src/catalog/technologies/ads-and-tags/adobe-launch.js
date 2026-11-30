export default {
	id: "adobe-launch",
	name: "Adobe Launch",
	website:
		"https://experienceleague.adobe.com/en/docs/experience-platform/tags/home",
	category: "Ads & tags",
	icon: "adobe",
	signals: [
		{ js: "_satellite.buildInfo.turbineVersion" },
		{ resource: /assets\.adobedtm\.com\// },
	],
};
