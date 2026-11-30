export default {
	id: "fastly",
	name: "Fastly",
	website: "https://www.fastly.com",
	category: "CDN",
	signals: [
		{ header: ["x-fastly-request-id", /./] },
		// the served-by name is Fastly's cache, the via its Varnish
		// one cache's name, or each one the response went through
		{
			header: ["x-served-by", /^cache-[a-z0-9-]+(?:, ?cache-[a-z0-9-]+)*$/i],
			weight: 50,
		},
		{ header: ["via", /varnish/i], weight: 50 },
		{ header: ["vary", /Fastly-SSL/i], weight: 50 },
	],
};
