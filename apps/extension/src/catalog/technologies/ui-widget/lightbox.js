export default {
	id: "lightbox",
	name: "Lightbox",
	website: "https://lokeshdhakar.com/projects/lightbox2/",
	npm: "lightbox2",
	category: "UI widget",
	implies: ["jquery"],
	signals: [
		{
			script: /Lightbox v(\d+\.\d+\.\d+)\s+\*\s+by Lokesh Dhakar/,
			label: "Lightbox banner",
		},
		{ js: "lightbox.imageCountLabel" },
		// the overlay it adds to every page it runs on, before any image
		// is opened
		{ dom: "#lightboxOverlay + #lightbox .lb-outerContainer" },
	],
};
