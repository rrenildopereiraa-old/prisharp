export default {
	id: "powerreviews",
	name: "PowerReviews",
	website: "https://www.powerreviews.com",
	category: "Reviews",
	signals: [
		{ resource: /\/\/ui\.powerreviews\.com\/stable\/(\d+\.\d+)\/ui\.js/ },
		{ js: "POWERREVIEWS.display" },
	],
};
