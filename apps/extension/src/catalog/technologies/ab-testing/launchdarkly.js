export default {
	id: "launchdarkly",
	name: "LaunchDarkly",
	website: "https://launchdarkly.com",
	category: "A/B testing",
	// where its client reads a visitor's flags and sends its events
	signals: [
		{
			resource:
				/\/\/(?:app|clientsdk|clientstream|events)\.launchdarkly\.com\//,
		},
		// its SDK bundled into a site's code: the name of one of its errors,
		// which minifiers keep. A busy page can stop listing its requests.
		{
			script: /["'`]LaunchDarklyInvalidEnvironmentIdError["'`]/,
			label: "its SDK's error names",
		},
	],
};
