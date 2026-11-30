export default {
	id: "kinsta",
	name: "Kinsta",
	website: "https://kinsta.com",
	category: "Hosting platform",
	signals: [{ header: ["x-kinsta-cache", /./] }],
};
