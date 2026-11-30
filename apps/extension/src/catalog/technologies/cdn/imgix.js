export default {
	id: "imgix",
	name: "imgix",
	website: "https://www.imgix.com",
	category: "CDN",
	// a source on imgix, named by its owner. Axeptio's banner loads its own
	// pictures from one on any site it runs on, so that one doesn't count.
	signals: [{ resource: /\/\/(?!axeptio\.)[\w-]+\.imgix\.net\// }],
};
