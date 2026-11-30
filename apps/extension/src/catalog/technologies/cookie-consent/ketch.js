export default {
	id: "ketch",
	name: "Ketch",
	website: "https://www.ketch.com",
	category: "Cookie consent",
	signals: [
		{
			resource:
				/\/\/global\.ketchcdn\.com\/web\/v\d+\/config\/[\w-]+\/[\w-]+\/boot\.js/,
		},
		{
			resource:
				/\/\/cdn\.ketchjs\.com\/ketchtag\/stable\/v(\d+\.\d+)\/ketch-sdk\.js/,
		},
	],
};
