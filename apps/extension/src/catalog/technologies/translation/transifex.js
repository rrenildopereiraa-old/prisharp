export default {
	id: "transifex",
	name: "Transifex",
	website: "https://www.transifex.com",
	category: "Translation",
	// Transifex Live, the script that translates a page in the browser
	signals: [{ resource: /\/\/cdn\.transifex\.com\/live\.js/ }],
};
