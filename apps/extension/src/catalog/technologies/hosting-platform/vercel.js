export default {
	id: "vercel",
	name: "Vercel",
	website: "https://vercel.com",
	category: "Hosting platform",
	brand: "vercel",
	signals: [
		{ header: ["x-vercel-id", /./] },
		{ header: ["server", /^vercel$/i] },
	],
};
