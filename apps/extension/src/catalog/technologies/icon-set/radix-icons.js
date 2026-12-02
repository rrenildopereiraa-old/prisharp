export default {
	id: "radix-icons",
	name: "Radix Icons",
	website: "https://www.radix-ui.com/icons",
	npm: "@radix-ui/react-icons",
	category: "Icon set",
	brand: "radix",
	icon: "radix",
	// drawn on a 15 grid, which is Radix Icons' own, but any 15px icon is
	// too, so it counts only beside Radix UI
	requires: ["radix"],
	signals: [{ dom: "svg[width='15'][height='15'][viewBox='0 0 15 15']" }],
};
