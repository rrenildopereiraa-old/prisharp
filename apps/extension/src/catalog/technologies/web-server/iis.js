export default {
	id: "iis",
	name: "IIS",
	website: "https://www.iis.net",
	category: "Web server",
	icon: "microsoft",
	signals: [{ header: ["server", /^Microsoft-IIS(?:\/([\d.]+))?/] }],
};
