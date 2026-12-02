export default {
	id: "microsoft-clarity",
	name: "Microsoft Clarity",
	website: "https://clarity.microsoft.com",
	category: "Analytics",
	brand: "microsoft",
	signals: [
		// the tag, then the script it loads, under a folder named for its version
		{ resource: /www\.clarity\.ms\/tag\// },
		{ resource: /scripts\.clarity\.ms\/(\d+\.\d+\.\d+[\w.-]*)\/clarity\.js/ },
	],
};
