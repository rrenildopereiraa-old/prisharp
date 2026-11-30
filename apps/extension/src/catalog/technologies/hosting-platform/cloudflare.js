export default {
	id: "cloudflare",
	name: "Cloudflare",
	website: "https://www.cloudflare.com",
	category: "Hosting platform",
	signals: [
		{ header: ["cf-ray", /./] },
		{ header: ["server", /^cloudflare$/i] },
	],
};
