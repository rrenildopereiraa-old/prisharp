export default {
	id: "fontshare",
	name: "Fontshare",
	website: "https://www.fontshare.com",
	category: "Font service",
	// the stylesheet a site asks for its fonts, and the font files
	signals: [{ resource: /\/\/(?:api|cdn)\.fontshare\.com\/v2\// }],
};
