export default {
	id: "zendesk",
	name: "Zendesk",
	website: "https://www.zendesk.com",
	category: "Customer support",
	signals: [
		// what a help center hosted on Zendesk sends
		{ header: ["x-zendesk-origin-server", /./] },
		// the API its chat and help widget gives the page
		{ js: "zE" },
		{ resource: /static\.zdassets\.com\/ekr\/snippet\.js/ },
	],
};
