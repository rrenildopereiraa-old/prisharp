export default {
	id: "stytch",
	name: "Stytch",
	website: "https://stytch.com",
	category: "Authentication",
	signals: [
		// its SDK's API, at Stytch's own address or a site's own domain,
		// fetched with the project's public token
		{
			resource:
				/\/\/(?:api|web|elements)\.stytch\.com\/|\/sdk\/v1\/projects\/bootstrap\/public-token-(?:live|test)-/,
		},
	],
};
