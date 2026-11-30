export default {
	id: "express",
	name: "Express",
	website: "https://expressjs.com",
	npm: "express",
	category: "Server framework",
	// the header Express adds to every response unless it is turned off
	signals: [{ header: ["x-powered-by", /^Express$/] }],
};
