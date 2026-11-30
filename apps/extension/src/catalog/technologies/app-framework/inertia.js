export default {
	id: "inertia",
	name: "Inertia.js",
	website: "https://inertiajs.com",
	category: "App framework",
	signals: [
		// the page data Inertia renders into: on the root element before 3.0,
		// in a JSON script tag since
		{
			dom: "[data-page*='component'][data-page*='props'], script[data-page][type='application/json']",
		},
	],
};
