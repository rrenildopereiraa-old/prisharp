export default {
	id: "contentsquare",
	name: "Contentsquare",
	website: "https://contentsquare.com",
	category: "Analytics",
	signals: [
		// the tag's settings and its queue
		{ js: "CS_CONF" },
		{ js: "_uxa" },
		{ resource: /t\.contentsquare\.net\// },
	],
};
