export default {
	id: "katex",
	name: "KaTeX",
	website: "https://katex.org",
	npm: "katex",
	category: "JS library",
	signals: [{ dom: ".katex" }, { css: /\.katex(?:-display)?\s*\{/ }],
};
