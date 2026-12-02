export default {
	id: "cloudflare",
	name: "Cloudflare",
	website: "https://www.cloudflare.com",
	category: "Hosting platform",
	brand: "cloudflare",
	signals: [
		{ header: ["cf-ray", /./] },
		{ header: ["server", /^cloudflare$/i] },
	],
};
