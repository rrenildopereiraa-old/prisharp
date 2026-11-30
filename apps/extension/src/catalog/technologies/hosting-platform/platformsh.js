export default {
	id: "platformsh",
	name: "Platform.sh",
	website: "https://upsun.com",
	icon: "platformdotsh",
	category: "Hosting platform",
	// Upsun, as it is now named, sends the same headers
	signals: [
		{ header: ["x-platform-router", /./] },
		{ header: ["x-platform-cluster", /./] },
	],
};
