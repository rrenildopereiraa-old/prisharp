export default {
	id: "nouislider",
	name: "noUiSlider",
	website: "https://refreshless.com/nouislider/",
	npm: "nouislider",
	category: "UI widget",
	signals: [
		// the API it keeps on each element it turns into a slider
		{ domKey: "noUiSlider", exact: true },
		{ dom: ".noUi-target > .noUi-base" },
	],
};
