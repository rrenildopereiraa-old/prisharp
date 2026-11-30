export default {
	id: "jivochat",
	name: "JivoChat",
	website: "https://www.jivochat.com",
	category: "Customer support",
	signals: [{ js: "jivo_api" }, { resource: /code\.jivo(?:site\.com|\.ru)\// }],
};
