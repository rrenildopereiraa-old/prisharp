export default {
	id: "polar",
	name: "Polar",
	website: "https://polar.sh",
	category: "Payments",
	signals: [
		{ resource: /@polar-sh\/checkout|polar\.sh\/.*embed/ },
		{ dom: "[data-polar-checkout]" },
	],
};
