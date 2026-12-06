export default {
	id: "eloqua",
	name: "Oracle Eloqua",
	website: "https://www.oracle.com/marketing/marketing-automation/",
	category: "Analytics",
	// its tracking script, and the visits it counts
	signals: [
		{
			resource:
				/\/\/img\d*\.en25\.com\/i\/elqCfg(?:\.min)?\.js|\/\/s\d+\.t\.eloqua\.com\/visitor\//,
		},
	],
};
