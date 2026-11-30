export default {
	id: "braze",
	name: "Braze",
	website: "https://www.braze.com",
	category: "Email & push",
	signals: [
		// its web SDK, from Braze's CDN or the site's own copy, and its API
		{ resource: /\/\/js\.appboycdn\.com\/web-sdk\/(\d+\.\d+)\// },
		{ resource: /\/\/sdk\.[\w-]+\.braze\.(?:com|eu)\/api\/v3\// },
		{ js: "braze.BrazeSdkMetadata" },
	],
};
