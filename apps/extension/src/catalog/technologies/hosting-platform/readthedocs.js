export default {
	id: "readthedocs",
	name: "Read the Docs",
	website: "https://about.readthedocs.com",
	category: "Hosting platform",
	signals: [
		{ header: ["x-rtd-domain", /./] },
		{ meta: ["readthedocs-project-slug", /./] },
	],
};
