export default {
	id: "piano",
	name: "Piano",
	website: "https://piano.io",
	category: "Paywall",
	// Composer, once Tinypass, which some sites serve from their own address
	signals: [
		{ resource: /\/\/(?:cdn|experience)\.tinypass\.com\// },
		{ resource: /\/api\/tinypass\.min\.js/ },
		{ resource: /\/\/[\w-]+\.piano\.io\/xbuilder\/experience\// },
	],
};
