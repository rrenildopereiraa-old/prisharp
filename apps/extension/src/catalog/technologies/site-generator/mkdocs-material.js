export default {
	id: "mkdocs-material",
	name: "Material for MkDocs",
	website: "https://squidfunk.github.io/mkdocs-material/",
	category: "Site generator",
	icon: "materialformkdocs",
	implies: ["mkdocs"],
	signals: [{ meta: ["generator", /mkdocs-material-([\d.]+)/] }],
};
