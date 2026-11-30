export default {
	id: "owl-carousel",
	name: "Owl Carousel",
	website: "https://owlcarousel2.github.io/OwlCarousel2/",
	npm: "owl.carousel",
	category: "UI widget",
	implies: ["jquery"],
	signals: [
		{
			script: /Owl Carousel v(\d+\.\d+\.\d+)\s+\*\s+Copyright 2013/,
			label: "Owl Carousel banner",
		},
		{ js: "jQuery.fn.owlCarousel" },
		// the class it adds to each carousel it starts, and the wrapper
		// Owl Carousel 1 built around the slides
		{ dom: ".owl-carousel.owl-loaded, .owl-wrapper-outer" },
	],
};
