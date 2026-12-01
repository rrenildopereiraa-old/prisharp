export default {
	id: "remix-icon",
	name: "Remix Icon",
	website: "https://remixicon.com",
	npm: "remixicon",
	category: "Icon set",
	signals: [
		{ css: /Remix Icon v(\d+\.\d+\.\d+)/ },
		// the font its stylesheet declares, kept when a build bundles it
		{ css: /font-family:\s*["']?remixicon["']?[;}]/ },
		{ resource: /\/remixicon(?:@(\d+\.\d+\.\d+))?\/fonts\/remixicon/ },
	],
};
