export default {
	id: "boomtrain",
	name: "Boomtrain",
	website: "https://zetaglobal.com",
	category: "Email & push",
	// its personalization script, and the visits it sends
	signals: [
		{
			resource:
				/\/\/cdn\.boomtrain\.com\/p13n\/|\/\/events\.api\.boomtrain\.com\/event\//,
		},
	],
};
