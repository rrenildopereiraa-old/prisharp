export default {
	id: "deno-deploy",
	name: "Deno Deploy",
	website: "https://deno.com/deploy",
	icon: "deno",
	category: "Hosting platform",
	signals: [
		{ header: ["x-deno-trace-id", /./] },
		{ header: ["via", /deno-cluster\.net/] },
	],
};
