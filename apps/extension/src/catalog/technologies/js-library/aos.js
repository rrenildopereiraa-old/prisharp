export default {
	id: "aos",
	name: "AOS",
	website: "https://michalsnik.github.io/aos/",
	npm: "aos",
	category: "JS library",
	signals: [
		{ js: "AOS.refreshHard" },
		// the class it adds to each element it animates
		{ dom: "[data-aos].aos-init" },
	],
};
