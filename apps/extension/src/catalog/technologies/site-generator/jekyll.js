export default {
	id: "jekyll",
	name: "Jekyll",
	website: "https://jekyllrb.com",
	category: "Site generator",
	// the tag jekyll-seo-tag writes, which GitHub Pages turns on
	signals: [{ meta: ["generator", /^Jekyll v?([\d.]+)/i] }],
};
