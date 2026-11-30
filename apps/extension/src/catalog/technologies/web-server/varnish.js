export default {
	id: "varnish",
	name: "Varnish",
	website: "https://varnish-cache.org",
	category: "Web server",
	// Fastly runs its own fork of Varnish and sends X-Varnish too
	unless: [
		{ header: ["x-fastly-request-id", /./] },
		{
			header: ["x-served-by", /^cache-[a-z0-9-]+(?:, ?cache-[a-z0-9-]+)*$/i],
		},
	],
	signals: [
		// "1.1 <host> (Varnish/6.0)", the Via it adds to each response
		{ header: ["via", /\(Varnish\/([\d.]+)\)/] },
		// "1.1 varnish", the Via of Varnish 4 and later
		{ header: ["via", /(?:^|,\s*)1\.1 varnish(?:,|$)/i] },
		// the id of the request, and of the one that filled the cache
		{ header: ["x-varnish", /^\d+(?: \d+)?$/] },
	],
};
