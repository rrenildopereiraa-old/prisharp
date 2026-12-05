export default {
	id: "inmobi-choice",
	name: "InMobi Choice",
	website: "https://www.inmobi.com/choice",
	category: "Cookie consent",
	// its consent banner: the TCF script, or the one named after the site's account
	signals: [
		{
			resource:
				/\/\/cmp\.inmobi\.com\/(?:tcfv2\/cmp2|choice\/[\w-]+\/[\w.-]+\/choice)\.js/,
		},
	],
};
