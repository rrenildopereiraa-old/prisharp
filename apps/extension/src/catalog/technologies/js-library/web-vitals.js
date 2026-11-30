export default {
	id: "web-vitals",
	name: "web-vitals",
	website: "https://github.com/GoogleChrome/web-vitals",
	npm: "web-vitals",
	category: "JS library",
	icon: "googlechrome",
	signals: [
		// the global of its IIFE build
		{ js: "webVitals.onLCP" },
		{ resource: /\/web-vitals@(\d+(?:\.\d+){0,2})\/dist\// },
	],
};
