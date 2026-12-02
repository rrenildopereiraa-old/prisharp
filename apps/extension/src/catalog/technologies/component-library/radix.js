export default {
	id: "radix",
	name: "Radix UI",
	website: "https://www.radix-ui.com",
	npm: "radix-ui",
	category: "Component library",
	brand: "radix",
	signals: [
		{
			dom: "[data-radix-collection-item], [data-radix-popper-content-wrapper], [data-radix-scroll-area-viewport], [id^='radix-']",
		},
		// the attributes its primitives write, as the strings its code
		// keeps, for parts not open when the page loads
		{
			script:
				/["'`]data-radix-(?:collection-item|popper-content-wrapper|focus-guard)["'`]/,
			label: "a data-radix- attribute in its code",
		},
		// the size and origin its menus and popovers set on what they open,
		// read by the site's own styles. Not the accordion's height: the
		// tw-animate-css keyframes name it on sites with no Radix at all.
		{
			css: /var\(--radix-(?:dropdown-menu|popover|select|tooltip|hover-card|context-menu|menubar)-content-(?:transform-origin|available-(?:height|width))\b/,
			label: "a --radix- variable in its styles",
		},
	],
};
