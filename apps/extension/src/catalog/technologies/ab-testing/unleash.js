export default {
	id: "unleash",
	name: "Unleash",
	website: "https://www.getunleash.io",
	category: "A/B testing",
	// where its frontend SDK reads a visitor's flags: Unleash's hosted plan, or
	// a site's own Unleash Edge or proxy, which keeps the name in its address
	signals: [
		{
			resource:
				/\/\/[^?#]*unleash[^?#/]*\/(?:[\w-]+\/)*api\/(?:frontend|proxy)(?:[/?#]|$)/,
		},
	],
};
