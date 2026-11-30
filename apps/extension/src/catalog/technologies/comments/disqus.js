export default {
	id: "disqus",
	name: "Disqus",
	website: "https://disqus.com",
	category: "Comments",
	// the embed and the comment counts, under the site's own short name
	signals: [{ resource: /\/\/[\w-]+\.disqus\.com\/(?:embed|count)\.js/ }],
};
