export default {
	id: "plyr",
	name: "Plyr",
	website: "https://plyr.io",
	category: "Video player",
	npm: "plyr",
	// its script, stylesheet and icon sprite, from its own CDN or a package
	// one, with the version in the path
	signals: [
		{ resource: /\/\/cdn\.plyr\.io\/(\d+\.\d+\.\d+)\/plyr\b/ },
		{ resource: /\/plyr@(\d+\.\d+\.\d+)\/dist\/plyr\b/ },
	],
};
