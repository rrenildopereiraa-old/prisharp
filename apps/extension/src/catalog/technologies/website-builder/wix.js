export default {
	id: "wix",
	name: "Wix",
	website: "https://www.wix.com",
	category: "Website builder",
	signals: [
		{ meta: ["generator", /^Wix\.com Website Builder/] },
		// the bundles of Thunderbolt, the renderer every Wix site runs on
		{ jsPrefix: "webpackJsonp__wix_thunderbolt" },
		{ header: ["x-wix-request-id", /./] },
		// Wix's own file host, which a widget it sells can load elsewhere
		{ resource: /\/\/static\.parastorage\.com\//, weight: 50 },
	],
};
