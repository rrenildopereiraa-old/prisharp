export default {
	id: "lever",
	name: "Lever",
	website: "https://www.lever.co",
	category: "Hiring",
	signals: [
		{ resource: /\/\/api\.lever\.co\/v0\/postings\// },
		{ resource: /\/\/jobs(?:\.eu)?\.lever\.co\/[\w-]+/ },
		{ url: /^https:\/\/jobs(?:\.eu)?\.lever\.co\// },
	],
};
