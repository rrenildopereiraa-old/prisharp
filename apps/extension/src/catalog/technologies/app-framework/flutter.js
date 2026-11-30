export default {
	id: "flutter",
	name: "Flutter",
	website: "https://flutter.dev",
	category: "App framework",
	signals: [
		// the loader its bootstrap script sets up, and the element it draws
		// the app in
		{ js: "_flutter.buildConfig" },
		{ dom: "flutter-view, flt-glass-pane" },
	],
};
