export default {
	id: "swiper",
	name: "Swiper",
	website: "https://swiperjs.com",
	npm: "swiper",
	category: "UI widget",
	signals: [
		// the banner atop its scripts and stylesheets
		{
			script: /Swiper (\d+\.\d+\.\d+)\s+\*\s+Most modern mobile touch slider/,
		},
		{ css: /Swiper (\d+\.\d+\.\d+)\s+\*\s+Most modern mobile touch slider/ },
		// the class it adds to each slider it starts: `swiper-container-`
		// before Swiper 7
		{ dom: ".swiper-initialized, .swiper-container-initialized" },
		// Swiper Element, its web component
		{ dom: "swiper-container" },
	],
};
