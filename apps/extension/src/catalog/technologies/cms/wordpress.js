export default {
	id: "wordpress",
	name: "WordPress",
	website: "https://wordpress.org",
	category: "CMS",
	brand: "wordpress",
	signals: [
		{ meta: ["generator", /^WordPress ([\d.]+)/i] },
		{ resource: /\/wp-(content|includes)\// },
	],
};
