export default {
	id: "slick",
	name: "Slick",
	website: "https://kenwheeler.github.io/slick/",
	npm: "slick-carousel",
	category: "UI widget",
	implies: ["jquery"],
	// only the plugin itself: react-slick, which needs no jQuery, writes
	// the same .slick-initialized class on its carousels
	signals: [{ js: "jQuery.fn.slick" }],
};
