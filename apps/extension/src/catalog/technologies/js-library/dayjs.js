export default {
	id: "dayjs",
	name: "Day.js",
	website: "https://day.js.org",
	npm: "dayjs",
	category: "JS library",
	signals: [
		{ js: "dayjs.extend" },
		{ resource: /\/dayjs(?:@(\d+\.\d+\.\d+))?\/dayjs\.min\.js/ },
		// the flag it marks its own objects with, which minifiers keep
		{ script: /["'`]\$isDayjsObject["'`]/, label: "Day.js's object flag" },
	],
};
