export default {
	id: "motion",
	name: "Motion",
	website: "https://motion.dev",
	npm: "motion",
	category: "JS library",
	signals: [
		// the flag its components set once the first one mounts, for the
		// animations the server started to hand over
		{ js: "MotionIsMounted" },
	],
};
