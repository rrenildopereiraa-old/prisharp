export default {
	id: "chili-piper",
	name: "Chili Piper",
	website: "https://www.chilipiper.com",
	category: "Forms & scheduling",
	icon: "chilipiper",
	signals: [
		{
			resource:
				/js\.chilipiper\.com\/marketing\.js|[\w-]+\.chilipiper\.com\/(?:concierge-js|chat\/(?:embed|loader))\//,
		},
	],
};
