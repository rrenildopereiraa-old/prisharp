export default {
	id: "sift",
	name: "Sift",
	website: "https://sift.com",
	category: "Bot protection",
	signals: [{ resource: /\/\/cdn\.sift\.com\/s\.js/ }, { js: "_sift" }],
};
