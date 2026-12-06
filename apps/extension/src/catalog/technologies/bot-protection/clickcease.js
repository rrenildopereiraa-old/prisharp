export default {
	id: "clickcease",
	name: "ClickCease",
	website: "https://www.clickcease.com",
	category: "Bot protection",
	// its script that spots fake ad clicks
	signals: [{ resource: /\/\/www\.clickcease\.com\/monitor\/stat\.js/ }],
};
