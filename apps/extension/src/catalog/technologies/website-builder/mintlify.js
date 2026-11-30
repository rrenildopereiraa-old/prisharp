export default {
	id: "mintlify",
	name: "Mintlify",
	website: "https://www.mintlify.com",
	category: "Website builder",
	signals: [
		{ meta: ["generator", /^Mintlify$/] },
		{ header: ["x-mintlify-client-version", /./] },
	],
};
