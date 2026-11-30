export default {
	id: "envoy",
	name: "Envoy",
	website: "https://www.envoyproxy.io",
	category: "Web server",
	icon: "envoyproxy",
	signals: [
		{ header: ["server", /^envoy$/i] },
		{ header: ["x-envoy-upstream-service-time", /./] },
	],
};
