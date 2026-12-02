export default {
	id: "pusher",
	name: "Pusher",
	website: "https://pusher.com",
	npm: "pusher-js",
	category: "Backend",
	signals: [
		{ js: "Pusher.VERSION", version: true },
		{ resource: /\/\/js\.pusher\.com\/(\d+\.\d+(?:\.\d+)?)\// },
		// pusher-js bundled into a site's code: the name it gives the scripts
		// it loads, then its version
		{
			script:
				/["'`]Pusher\.ScriptReceivers["'`]\)(?:,\s*\w+\s*=\s*["'`](\d+\.\d+\.\d+)["'`])?/,
			label: "pusher-js in its code",
		},
	],
};
