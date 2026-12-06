export default {
	id: "zipkin",
	name: "Zipkin",
	website: "https://zipkin.io",
	category: "Monitoring",
	signals: [
		// the trace id of B3, Zipkin's format, sent back with the page
		{ header: ["x-b3-traceid", /^[\da-f]{16}(?:[\da-f]{16})?$/i] },
		// its JavaScript client, split into a chunk of its own
		{ resource: /\/npm\.zipkin\.[^/]*\.js/ },
	],
};
