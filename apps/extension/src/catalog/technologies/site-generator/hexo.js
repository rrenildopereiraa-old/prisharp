export default {
	id: "hexo",
	name: "Hexo",
	website: "https://hexo.io",
	npm: "hexo",
	category: "Site generator",
	signals: [{ meta: ["generator", /^Hexo ([\d.]+)/i] }],
};
