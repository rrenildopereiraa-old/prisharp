export default {
	id: "hostinger",
	name: "Hostinger",
	website: "https://www.hostinger.com",
	category: "Hosting platform",
	// Hostinger's own CDN, in front of the sites it hosts
	signals: [
		{ header: ["server", /^hcdn$/] },
		{ header: ["x-hcdn-request-id", /./] },
	],
};
