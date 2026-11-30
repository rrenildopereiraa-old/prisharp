export default {
	id: "animate-css",
	name: "Animate.css",
	website: "https://animate.style",
	npm: "animate.css",
	category: "CSS framework",
	signals: [
		// the banner atop its stylesheet, under each of the sites it has had
		{
			css: /animate\.css -\s?https?:\/\/\S+\s+\*\s+Version - (\d+\.\d+\.\d+)/,
		},
		// the class every animation needs since Animate.css 4
		{ classes: ["animate__animated"] },
	],
};
