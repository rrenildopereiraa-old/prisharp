export default {
	id: "equalweb",
	name: "EqualWeb",
	website: "https://www.equalweb.com",
	category: "Accessibility",
	signals: [
		{
			resource:
				/\/\/cdn\.equalweb\.com\/core\/(\d+\.\d+\.\d+)\/accessibility\.js/,
		},
		{ js: "interdeal.version", version: true },
	],
};
