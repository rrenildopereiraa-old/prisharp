export default {
	id: "clerk",
	name: "Clerk",
	website: "https://clerk.com",
	category: "Authentication",
	signals: [
		{ js: "Clerk.version", version: true },
		{ resource: /clerk\.[\w.-]+\/npm\/@clerk/ },
	],
};
