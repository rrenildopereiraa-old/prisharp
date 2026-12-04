export default {
	id: "open-props",
	name: "Open Props",
	website: "https://open-props.style",
	npm: "open-props",
	category: "CSS framework",
	// two of its variables with the values it gives them, as a site that
	// imports only some of its files still has one of them
	signals: [
		{
			css: /--ease-squish-1:\s*cubic-bezier\(\s*0?\.5\s*,\s*-0?\.1\s*,\s*0?\.1\s*,\s*1\.5\s*\)/,
		},
		{ css: /--size-fluid-1:\s*clamp\(\s*0?\.5rem\s*,\s*1vw\s*,\s*1rem\s*\)/ },
	],
};
