export default {
	id: "framer",
	name: "Framer",
	website: "https://www.framer.com",
	category: "Website builder",
	signals: [
		{ meta: ["generator", /^Framer\b/i] },
		{ dom: "#__framer-badge-container" },
		{ resource: /framerusercontent\.com/ },
	],
};
