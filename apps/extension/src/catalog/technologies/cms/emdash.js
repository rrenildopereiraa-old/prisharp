export default {
	id: "emdash",
	name: "EmDash",
	website: "https://github.com/emdash-cms/emdash",
	npm: "emdash",
	category: "CMS",
	icon: "cloudflare",
	// the route it serves a site's media and content from
	signals: [
		{ resource: /\/_emdash\/api\// },
		// the variable its image component's caption is styled from
		{ css: /var\(--emdash-caption-color\b/ },
	],
};
