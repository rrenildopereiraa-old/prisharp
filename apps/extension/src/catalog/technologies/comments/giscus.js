export default {
	id: "giscus",
	name: "giscus",
	website: "https://giscus.app",
	category: "Comments",
	signals: [
		{ resource: /\/\/giscus\.app\/client\.js/ },
		{ dom: "iframe.giscus-frame" },
	],
};
