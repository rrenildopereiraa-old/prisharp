export default {
	id: "posthog",
	name: "PostHog",
	website: "https://posthog.com",
	category: "Analytics",
	signals: [
		{ js: "posthog.__loaded" },
		// what its client keeps on window when bundled without the global
		{ js: "_POSTHOG_REMOTE_CONFIG" },
		{ js: "__PosthogExtensions__" },
		{ resource: /\.posthog\.com\/./ },
		// its session recorder, served through the site's own domain
		{ resource: /\/static\/[\d.]+\/posthog-recorder\.js/ },
	],
};
