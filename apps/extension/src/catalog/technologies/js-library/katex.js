export default {
	id: "katex",
	name: "KaTeX",
	website: "https://katex.org",
	npm: "katex",
	category: "JS library",
	signals: [
		{ dom: ".katex" },
		// its own stylesheet: the fonts it ships and the rule that sets them.
		// A site's styles for its output, such as ".chat .katex-display", are
		// not KaTeX on the page.
		{ css: /font-family:\s*["']?KaTeX_|(?:^|[}\s])\.katex\s*\{\s*font:/ },
	],
};
