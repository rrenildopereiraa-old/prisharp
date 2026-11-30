export default {
	id: "heroku",
	name: "Heroku",
	website: "https://www.heroku.com",
	category: "Hosting platform",
	// its routers: vegur, the newer heroku-router, and Private Spaces'
	signals: [{ header: ["via", /\b(?:vegur|heroku-router|spaces-router)\b/] }],
};
