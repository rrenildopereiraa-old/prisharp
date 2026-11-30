export default {
	id: "trustarc",
	name: "TrustArc",
	website: "https://trustarc.com",
	category: "Cookie consent",
	signals: [
		{
			resource: /\/\/consent\.trustarc\.com\/(?:notice|asset|autoblockasset)/,
		},
		// its name from when it was TRUSTe
		{ js: "truste" },
	],
};
