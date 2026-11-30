export default {
	id: "goatcounter",
	name: "GoatCounter",
	website: "https://www.goatcounter.com",
	category: "Analytics",
	signals: [
		{ js: "goatcounter.count" },
		{
			resource: /gc\.zgo\.at\/count(?:\.v\d+)?\.js|\.goatcounter\.com\/count/,
		},
	],
};
