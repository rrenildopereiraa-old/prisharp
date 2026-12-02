export default {
	id: "polyfill-io",
	name: "Polyfill.io",
	website: "https://github.com/Financial-Times/polyfill-service",
	category: "JS library",
	signals: [
		// the service's own path, on polyfill.io, a mirror or a site's own
		// copy, such as theguardian.com's
		{
			resource:
				/\/polyfill\.io\/v[23]\/polyfill(?:\.min)?\.js|\/\/cdnjs\.cloudflare\.com\/polyfill\/v3\/polyfill(?:\.min)?\.js|\/\/polyfill-fastly\.io\/v3\//,
		},
		// the comment at the top of every bundle it builds
		{ script: /\* Polyfill service v(\d+\.\d+\.\d+)/ },
	],
};
