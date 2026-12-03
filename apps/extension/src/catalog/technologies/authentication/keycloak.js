export default {
	id: "keycloak",
	name: "Keycloak",
	website: "https://www.keycloak.org",
	category: "Authentication",
	// the OpenID Connect paths of a Keycloak realm, which a page's sign-in
	// checks open in a hidden frame
	signals: [
		{
			resource:
				/\/realms\/[\w.-]+\/protocol\/openid-connect\/(?:auth|login-status-iframe\.html|3p-cookies\/)/,
		},
	],
};
