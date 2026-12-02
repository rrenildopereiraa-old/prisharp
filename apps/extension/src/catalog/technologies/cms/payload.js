export default {
	id: "payload",
	name: "Payload",
	website: "https://payloadcms.com",
	npm: "payload",
	category: "CMS",
	icon: "payloadcms",
	signals: [
		// Payload adds its name to the header Next.js sends
		{ header: ["x-powered-by", /\bPayload\b/] },
		// the address Payload serves uploaded files from, by default
		{ resource: /\/api\/media\/file\// },
	],
};
