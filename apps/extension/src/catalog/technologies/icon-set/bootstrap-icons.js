export default {
	id: "bootstrap-icons",
	name: "Bootstrap Icons",
	website: "https://icons.getbootstrap.com",
	npm: "bootstrap-icons",
	category: "Icon set",
	brand: "bootstrap",
	icon: "bootstrap",
	signals: [
		{ css: /Bootstrap Icons v(\d+\.\d+\.\d+)/ },
		{ css: /font-family:\s*["']?bootstrap-icons["']?[;}]/ },
		{
			resource: /\/bootstrap-icons(?:@(\d+\.\d+\.\d+))?\/font\/bootstrap-icons/,
		},
	],
};
