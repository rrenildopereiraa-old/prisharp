export default {
	id: "nextjs-app-router",
	name: "Next.js App Router",
	website: "https://nextjs.org/docs/app",
	category: "App framework",
	brand: "nextjs",
	icon: "nextjs",
	implies: ["nextjs"],
	// the queue its server components stream into, which only the App
	// Router writes: a Pages Router page carries __NEXT_DATA__ instead
	signals: [{ js: "__next_f" }],
};
