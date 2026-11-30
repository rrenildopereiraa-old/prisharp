export default {
	id: "statcounter",
	name: "Statcounter",
	website: "https://statcounter.com",
	category: "Analytics",
	signals: [
		// what counter.js defines, which the snippet's settings alone don't
		{ js: "_statcounter" },
		{
			resource:
				/statcounter\.com\/counter\/counter(?:_xhtml)?\.js|\/\/c\.statcounter\.com\//,
		},
	],
};
