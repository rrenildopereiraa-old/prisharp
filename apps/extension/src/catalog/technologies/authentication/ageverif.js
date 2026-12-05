export default {
	id: "ageverif",
	name: "AgeVerif",
	website: "https://www.ageverif.com",
	category: "Authentication",
	// its age check script
	signals: [
		{
			resource:
				/\/\/(?:www|static)\.ageverif\.com\/(?:checker\.js|checker-script\/)/,
		},
	],
};
