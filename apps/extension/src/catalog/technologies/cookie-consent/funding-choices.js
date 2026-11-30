export default {
	id: "funding-choices",
	name: "Funding Choices",
	website: "https://support.google.com/fundingchoices",
	category: "Cookie consent",
	icon: "googlelogo",
	signals: [
		// the consent messages Google serves for AdSense, Ad Manager and
		// AdMob, as Privacy & messaging
		{ resource: /\/\/fundingchoicesmessages\.google\.com\// },
		// what that script adds to the googlefc queue the tag sets up
		{ js: "googlefc.ConsentStatusEnum" },
	],
};
