export default {
	id: "gitbook",
	name: "GitBook",
	website: "https://www.gitbook.com",
	category: "Website builder",
	signals: [
		{ meta: ["generator", /^GitBook\b/] },
		{ header: ["x-gitbook-route-site", /./] },
	],
};
