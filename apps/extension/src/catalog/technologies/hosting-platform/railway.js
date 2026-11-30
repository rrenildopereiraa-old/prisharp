export default {
	id: "railway",
	name: "Railway",
	website: "https://railway.com",
	category: "Hosting platform",
	signals: [
		{ header: ["x-railway-request-id", /./] },
		{ header: ["x-railway-edge", /./] },
	],
};
