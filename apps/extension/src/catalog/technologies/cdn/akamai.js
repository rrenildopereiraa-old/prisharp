export default {
	id: "akamai",
	name: "Akamai",
	website: "https://www.akamai.com",
	category: "CDN",
	signals: [
		{ header: ["server", /^Akamai(?:GHost|NetStorage)/] },
		{ header: ["x-akamai-transformed", /./] },
		{ header: ["x-akamai-request-id", /./] },
		{ header: ["akamai-grn", /./] },
		// the edge that answered, named in its cache status
		{ header: ["x-cache", /\bAkamaiGHost\//] },
	],
};
