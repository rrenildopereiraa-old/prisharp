export default {
	id: "tailwindcss",
	name: "Tailwind CSS",
	website: "https://tailwindcss.com",
	npm: "tailwindcss",
	category: "CSS framework",
	brand: "tailwind",
	signals: [
		{ css: /tailwindcss v([\d.]+)/ },
		// Minifiers often drop the banner. What stays: Tailwind's reset of
		// its own variables, and in v4 an @property for each of them.
		{
			css: /@property --tw-|--tw-(?:ring-offset-shadow|shadow|border-spacing-x):/,
		},
		// v3's reset, which gives every ::before and ::after its content
		{ css: /:after\s*\{\s*--tw-content:\s*(?:""|'')/ },
		{ resource: /cdn\.tailwindcss\.com|@tailwindcss\/browser/ },
	],
};
