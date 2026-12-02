export default {
	id: "phoenix-liveview",
	name: "Phoenix LiveView",
	website: "https://github.com/phoenixframework/phoenix_live_view",
	category: "Server framework",
	brand: "phoenix",
	icon: "phoenixframework",
	implies: ["phoenix"],
	signals: [
		{ dom: "[data-phx-main], [data-phx-session]" },
		{ js: "liveSocket", weight: 50 },
	],
};
