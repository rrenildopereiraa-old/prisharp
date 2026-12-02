export default {
	id: "statamic",
	name: "Statamic",
	website: "https://statamic.com",
	category: "CMS",
	signals: [{ header: ["x-powered-by", /\bStatamic\b/] }],
};
