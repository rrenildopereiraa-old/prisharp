export default {
	id: "caddy",
	name: "Caddy",
	website: "https://caddyserver.com",
	category: "Web server",
	signals: [
		{ header: ["server", /^Caddy\b/] },
		// Caddy as a proxy in front of another server
		{ header: ["via", /\bCaddy\b/] },
	],
};
