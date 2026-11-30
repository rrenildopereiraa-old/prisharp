export default {
	id: "auth0",
	name: "Auth0",
	website: "https://auth0.com",
	category: "Authentication",
	signals: [
		// a tenant's own domain, which the SDK calls to sign in and refresh
		{ resource: /\/\/[\w.-]+\.auth0\.com\// },
	],
};
