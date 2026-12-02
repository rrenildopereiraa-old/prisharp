export default {
	id: "bunny-cdn",
	name: "Bunny CDN",
	website: "https://bunny.net/cdn/",
	category: "CDN",
	brand: "bunny",
	icon: "bunny-fonts",
	signals: [
		{ header: ["server", /^BunnyCDN/] },
		{ header: ["cdn-pullzone", /^\d+$/] },
	],
};
