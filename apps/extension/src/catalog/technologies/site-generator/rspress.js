export default {
	id: "rspress",
	name: "Rspress",
	website: "https://rspress.rs",
	npm: "rspress",
	category: "Site generator",
	implies: ["react"],
	signals: [{ meta: ["generator", /^Rspress v?([\w.-]+)/i] }],
};
