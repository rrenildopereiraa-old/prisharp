export default {
	id: "gsap",
	name: "GSAP",
	website: "https://gsap.com",
	npm: "gsap",
	category: "JS library",
	signals: [
		{ js: "gsap.version", version: true },
		// the versions it lists on window as each copy loads, kept when a
		// bundle doesn't expose gsap itself
		{ js: "gsapVersions.0", version: true },
	],
};
