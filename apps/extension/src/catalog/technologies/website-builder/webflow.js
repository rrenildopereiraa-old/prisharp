export default {
	id: "webflow",
	name: "Webflow",
	website: "https://webflow.com",
	category: "Website builder",
	signals: [
		{ dom: "html[data-wf-site]" },
		{ meta: ["generator", /^Webflow\b/i] },
	],
};
