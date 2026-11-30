export default {
	id: "ashby",
	name: "Ashby",
	website: "https://www.ashbyhq.com",
	category: "Hiring",
	signals: [
		{ resource: /\/\/jobs\.ashbyhq\.com\/[\w.%-]+/ },
		{ url: /^https:\/\/jobs\.ashbyhq\.com\// },
	],
};
