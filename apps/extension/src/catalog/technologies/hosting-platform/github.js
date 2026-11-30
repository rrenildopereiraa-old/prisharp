export default {
	id: "github",
	name: "GitHub Pages",
	website: "https://pages.github.com",
	category: "Hosting platform",
	// github.com sends the same server header as the sites it hosts
	unless: [{ url: /^https?:\/\/(?:[\w-]+\.)*github\.com\// }],
	signals: [{ header: ["server", /^GitHub\.com$/i] }],
};
