export default {
	id: "jetpack",
	name: "Jetpack",
	website: "https://jetpack.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/jetpack\// }],
};
