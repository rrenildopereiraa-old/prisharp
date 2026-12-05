import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("auth services, from what they call", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://acme.com/api/auth/session",
					"https://acme.okta.com/oauth2/v1/authorize",
					"https://cognito-idp.eu-west-1.amazonaws.com/",
					"https://login.microsoftonline.com/common/oauth2/v2.0/authorize",
				],
			}),
			technologies,
		),
	);
	for (const name of [
		"Auth.js",
		"Okta",
		"Amazon Cognito",
		"Microsoft Entra ID",
	]) {
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("Better Auth's session path is not Auth.js", () => {
	const resources = ["https://acme.com/api/auth/get-session"];
	assert.ok(
		!names(detect(page({ resources }), technologies)).includes("Auth.js"),
	);
});

test("sign-in services, from the APIs their SDKs call", () => {
	finds([
		{
			name: "Stytch",
			page: {
				resources: [
					"https://api.stytchb2b.example.com/sdk/v1/projects/bootstrap/public-token-live-58df57a9-a1f5-4066-bc0c-2ff942db684f",
				],
			},
		},
		{
			name: "Stytch",
			page: { resources: ["https://web.stytch.com/sdk/v1/events"] },
		},
		{
			name: "Privy",
			page: {
				resources: [
					"https://auth.privy.io/api/v1/apps/clmv1d6am07asib0fs4ss7w2x",
				],
			},
		},
		{
			name: "SuperTokens",
			page: {
				js: {
					"__supertokensSessionRecipe.getAccessTokenPayloadSecurely": true,
				},
			},
		},
	]);
});

test("Keycloak, from the sign-in paths of a realm", () => {
	finds([
		{
			name: "Keycloak",
			page: {
				resources: [
					"https://sso.malwarebytes.com/realms/idms/protocol/openid-connect/login-status-iframe.html",
				],
			},
		},
		{
			name: "Keycloak",
			page: {
				resources: [
					"https://auth.actu.fr/auth/realms/actu-fr/protocol/openid-connect/3p-cookies/step1.html",
				],
			},
		},
		{
			name: "Keycloak",
			page: {
				resources: [
					"https://accounts.bahn.de/auth/realms/db/protocol/openid-connect/auth?client_id=x",
				],
			},
		},
	]);
	// another provider's OpenID Connect path, and Keycloak's own site
	const found = names(
		detect(
			page({
				resources: [
					"https://login.example.com/oauth2/default/v1/authorize",
					"https://www.keycloak.org/resources/images/logo.svg",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Keycloak"));
});

// shinigami.asia bundles its AuthKit client into its own code
test("WorkOS from its AuthKit client", () => {
	finds([
		{
			name: "WorkOS",
			page: {
				resources: [
					"https://api.workos.com/user_management/authorize?client_id=client_01",
				],
			},
		},
		{
			name: "WorkOS",
			page: {
				script: scripts(
					'var es={codeVerifier:"workos:code-verifier",user:"workos:user",refreshToken:"workos:refresh-token"}',
				),
			},
		},
	]);
	// a consent tool's list of hosts, and a link to WorkOS's site
	const found = names(
		detect(
			page({
				resources: ["https://workos.com/blog"],
				script: scripts('{"api.workos.com":["Essential"]}'),
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("WorkOS"));
});

// a second batch from the same count of outside hosts
test("AgeVerif, from their scripts and calls", () => {
	finds([
		{
			name: "AgeVerif",
			page: {
				resources: [
					"https://www.ageverif.com/checker.js?key=QGjZ7wzaCIu14Jb8kPjD23vnhtPWUpx2UPUvQ0iJ",
				],
			},
		},
	]);
});

test("AgeVerif is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.ageverif.com/favicon.svg"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("AgeVerif"), found.join(", "));
});
