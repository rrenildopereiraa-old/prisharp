export default {
	id: "posthog",
	name: "PostHog",
	website: "https://posthog.com",
	category: "Analytics",
	signals: [
		{ js: "posthog.__loaded" },
		{ resource: /\.posthog\.com\/./ },
		// its session recorder, served through the site's own domain
		{ resource: /\/static\/[\d.]+\/posthog-recorder\.js/ },
	],
};
