export default {
	id: "nginx",
	name: "Nginx",
	website: "https://nginx.org",
	category: "Web server",
	signals: [{ header: ["server", /^nginx(?:\/([\d.]+))?/i] }],
};
