export default {
	id: "calendly",
	name: "Calendly",
	website: "https://calendly.com",
	category: "Forms & scheduling",
	signals: [
		// the embed script, and the booking page it frames
		{
			resource:
				/\/\/assets\.calendly\.com\/assets\/external\/widget\.js|\/\/calendly\.com\/[\w/-]+\?[^#]*embed_domain=/,
		},
		{ js: "Calendly.initInlineWidget" },
	],
};
