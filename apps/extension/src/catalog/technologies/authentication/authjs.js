export default {
	id: "authjs",
	name: "Auth.js",
	website: "https://authjs.dev",
	npm: "@auth/core",
	category: "Authentication",
	// the session its client fetches, at its default base path
	signals: [{ resource: /\/api\/auth\/session(?:\?|$)/ }],
};
