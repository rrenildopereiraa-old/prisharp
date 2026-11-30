export default {
	id: "docusaurus",
	name: "Docusaurus",
	website: "https://docusaurus.io",
	npm: "@docusaurus/core",
	category: "Site generator",
	implies: ["react"],
	signals: [{ meta: ["generator", /^Docusaurus v?([\d.]+)/i] }],
};
