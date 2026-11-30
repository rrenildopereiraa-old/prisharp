export default {
	id: "daisyui",
	name: "daisyUI",
	website: "https://daisyui.com",
	npm: "daisyui",
	category: "Component library",
	implies: ["tailwindcss"],
	signals: [
		{ css: /daisyUI ([\d.]+)/ },
		// a theme variable only daisyUI defines
		{ css: /--radius-selector:/ },
	],
};
