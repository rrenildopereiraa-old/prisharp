export default {
	id: "litespeed",
	name: "LiteSpeed",
	website: "https://www.litespeedtech.com",
	category: "Web server",
	signals: [
		// "LiteSpeed", or "LiteSpeed/1.8.3 Open" from OpenLiteSpeed when it
		// shows its version
		{ header: ["server", /^LiteSpeed(?:\/([\d.]+))?/i] },
		// what its LSCache plugins send for a cached page
		{ header: ["x-litespeed-cache", /./] },
	],
};
