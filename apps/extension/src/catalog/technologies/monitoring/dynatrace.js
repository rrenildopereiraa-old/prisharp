export default {
	id: "dynatrace",
	name: "Dynatrace",
	website: "https://www.dynatrace.com",
	category: "Monitoring",
	signals: [
		// the API its real user monitoring agent gives the page
		{ js: "dtrum.enable" },
		// the agent, which it serves from the site's own address
		{ resource: /\/ruxitagentjs_[\w-]+\.js/ },
	],
};
