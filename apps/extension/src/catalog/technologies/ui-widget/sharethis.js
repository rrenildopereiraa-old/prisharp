export default {
	id: "sharethis",
	name: "ShareThis",
	website: "https://sharethis.com",
	category: "UI widget",
	// its share buttons script, and the buttons' settings
	signals: [
		{
			resource:
				/\/\/platform-api\.sharethis\.com\/js\/sharethis\.js|\/\/buttons-config\.sharethis\.com\/js\//,
		},
	],
};
