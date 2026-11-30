export default {
	id: "wunderkind",
	name: "Wunderkind",
	website: "https://www.wunderkind.co",
	category: "Email & push",
	// once BounceX, and some sites still load it from that address
	signals: [
		{ resource: /\/\/tag\.(?:wknd\.ai|bounceexchange\.com)\/\d+\/i\.js/ },
	],
};
