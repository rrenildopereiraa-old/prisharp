export default {
	id: "rollbar",
	name: "Rollbar",
	website: "https://rollbar.com",
	category: "Monitoring",
	signals: [
		{ js: "_rollbarConfig.accessToken" },
		{
			resource:
				/\/\/cdn\.rollbar\.com\/rollbarjs\/refs\/tags\/v(\d+\.\d+\.\d+)\/rollbar/,
		},
		{ resource: /\/\/api\.rollbar\.com\/api\/1\/item\// },
	],
};
