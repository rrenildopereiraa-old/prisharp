export default {
	id: "phosphor",
	name: "Phosphor Icons",
	website: "https://phosphoricons.com",
	npm: "@phosphor-icons/web",
	category: "Icon set",
	signals: [
		// @phosphor-icons/react's default context, which minifiers keep
		{
			script:
				/size:\s*"1em",\s*weight:\s*"regular",\s*mirrored:\s*(?:!1|false)/,
			label: "IconContext: 1em, regular weight, not mirrored",
		},
		{ css: /font-family:\s*["']?Phosphor/ },
		// its icons are drawn on a 256 grid at 1em; others use 256 too
		{ dom: "svg[viewBox='0 0 256 256'][width='1em']", weight: 50 },
	],
};
