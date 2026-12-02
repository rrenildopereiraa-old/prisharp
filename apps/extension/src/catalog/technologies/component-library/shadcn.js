export default {
	id: "shadcn",
	name: "shadcn/ui",
	website: "https://ui.shadcn.com",
	category: "Component library",
	requires: ["tailwindcss"],
	signals: [
		// slot names only shadcn/ui writes
		{
			dom: "[data-slot='dropdown-menu-trigger'], [data-slot='dialog-content'], [data-slot='sidebar-provider'], [data-slot='navigation-menu']",
		},
		// HeroUI writes button and card slots too, so these need its theme
		{ dom: "[data-slot='button'], [data-slot='card']", weight: 50 },
		// its theme, set or read: a large stylesheet can end past what is read
		{ css: /--popover-foreground[:)]/, weight: 50 },
		// slot names only shadcn/ui writes, in its components' code
		{
			script:
				/["'`]data-slot["'`]\s*:\s*["'`](?:alert-description|scroll-area-content|dropdown-menu-trigger|dialog-content|navigation-menu)["'`]/,
			label: "its slot names in its code",
		},
	],
};
