export default {
	id: "onesignal",
	name: "OneSignal",
	website: "https://onesignal.com",
	category: "Email & push",
	signals: [
		// the count its SDK keeps of how often it has loaded
		{ js: "__oneSignalSdkLoadCount" },
		{ resource: /cdn\.onesignal\.com\/sdks\// },
	],
};
