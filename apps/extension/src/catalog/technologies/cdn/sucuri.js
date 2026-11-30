export default {
	id: "sucuri",
	name: "Sucuri",
	website: "https://sucuri.net",
	category: "CDN",
	// its firewall, which sites put in front of themselves
	signals: [
		{ header: ["server", /^Sucuri\/Cloudproxy/] },
		{ header: ["x-sucuri-id", /./] },
	],
};
