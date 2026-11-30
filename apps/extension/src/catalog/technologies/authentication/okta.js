export default {
	id: "okta",
	name: "Okta",
	website: "https://www.okta.com",
	category: "Authentication",
	signals: [
		{
			resource:
				/\/\/[\w.-]+\.okta(?:preview|-emea)?\.com\/|global\.oktacdn\.com/,
		},
		{ resource: /okta-sign-in(?:\.min)?\.(?:js|css)/ },
	],
};
