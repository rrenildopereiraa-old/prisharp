export default {
	id: "nextjs",
	name: "Next.js",
	website: "https://nextjs.org",
	npm: "next",
	category: "App framework",
	brand: "nextjs",
	implies: ["react"],
	signals: [
		{ js: "next.version", version: true },
		{ js: "__NEXT_DATA__" },
		{ js: "__next_f" },
		{ resource: /\/_next\/static\// },
		{ header: ["x-powered-by", /next\.js/i] },
	],
};
