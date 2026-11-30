export default {
	id: "pusher",
	name: "Pusher",
	website: "https://pusher.com",
	npm: "pusher-js",
	category: "Backend",
	signals: [
		{ js: "Pusher.VERSION", version: true },
		{ resource: /\/\/js\.pusher\.com\/(\d+\.\d+(?:\.\d+)?)\// },
	],
};
