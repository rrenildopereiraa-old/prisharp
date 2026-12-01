export default {
	id: "bugsnag",
	name: "Bugsnag",
	website: "https://www.bugsnag.com",
	category: "Monitoring",
	signals: [
		{ js: "Bugsnag._client._notifier.version", version: true },
		// version 3 and earlier
		{ js: "Bugsnag.notifyException" },
		{ resource: /\/\/(?:sessions|notify)\.bugsnag\.com\// },
		{
			resource:
				/\/\/d2wy8f7a9ursnm\.cloudfront\.net\/(?:v(\d+\.\d+\.\d+)\/)?bugsnag/,
		},
		// a bundler's chunk of its packages, or a CDN copy of them
		{ resource: /\/@bugsnag(?:--|\/)(?:browser|js)\b(?:@(\d+\.\d+\.\d+))?/ },
	],
};
