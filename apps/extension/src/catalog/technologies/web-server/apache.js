export default {
	id: "apache",
	name: "Apache HTTP Server",
	website: "https://httpd.apache.org",
	category: "Web server",
	signals: [{ header: ["server", /^Apache(?:\/([\d.]+))?/] }],
};
