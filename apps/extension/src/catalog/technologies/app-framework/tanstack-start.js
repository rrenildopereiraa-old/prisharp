export default {
	id: "tanstack-start",
	name: "TanStack Start",
	website: "https://tanstack.com/start",
	npm: "@tanstack/react-start",
	category: "App framework",
	icon: "tanstack",
	implies: ["tanstack-router"],
	signals: [{ js: "__TSR_ROUTER__" }, { js: "$_TSR" }],
};
