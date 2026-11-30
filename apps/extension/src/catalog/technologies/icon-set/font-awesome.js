export default {
	id: "font-awesome",
	name: "Font Awesome",
	website: "https://fontawesome.com",
	npm: "@fortawesome/fontawesome-free",
	category: "Icon set",
	icon: "fontawesome",
	signals: [
		{ css: /Font Awesome (?:Free|Pro) ([\d.]+)/ },
		{
			resource: /kit\.fontawesome\.com|use\.fontawesome\.com|font-?awesome/i,
		},
		{ dom: "svg.svg-inline--fa" },
	],
};
