export default {
	id: "kasada",
	name: "Kasada",
	website: "https://www.kasada.io",
	category: "Bot protection",
	signals: [{ js: "KPSDK" }, { resource: /[?&]x-kpsdk-v=/ }],
};
