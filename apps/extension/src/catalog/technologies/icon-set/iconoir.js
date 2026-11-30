export default {
	id: "iconoir",
	name: "Iconoir",
	website: "https://iconoir.com",
	npm: "iconoir",
	category: "Icon set",
	signals: [
		// iconoir-react: 1.5em with a color attribute, which few others set
		{
			dom: "svg[width='1.5em'][height='1.5em'][color='currentColor']",
		},
		// the CSS version: <i class="iconoir-home">
		{ dom: "[class^='iconoir-'], [class*=' iconoir-']" },
	],
};
