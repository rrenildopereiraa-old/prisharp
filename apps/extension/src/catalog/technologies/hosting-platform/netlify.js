export default {
	id: "netlify",
	name: "Netlify",
	website: "https://www.netlify.com",
	category: "Hosting platform",
	signals: [
		{ header: ["x-nf-request-id", /./] },
		{ header: ["server", /^netlify$/i] },
	],
};
