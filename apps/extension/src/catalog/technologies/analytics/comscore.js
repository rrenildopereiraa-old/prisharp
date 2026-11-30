export default {
	id: "comscore",
	name: "Comscore",
	website: "https://www.comscore.com",
	category: "Analytics",
	signals: [
		{ resource: /\/\/sb\.scorecardresearch\.com\/(?:cs\/\d+\/)?beacon\.js/ },
		// the beacon it sends, with the publisher's id as c2
		{ resource: /\/\/sb\.scorecardresearch\.com\/b2?\?c1=\d+&c2=\d+/ },
	],
};
