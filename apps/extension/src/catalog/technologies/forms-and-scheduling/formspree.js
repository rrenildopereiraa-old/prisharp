export default {
	id: "formspree",
	name: "Formspree",
	website: "https://formspree.io",
	category: "Forms & scheduling",
	// a form that posts to its endpoint
	signals: [{ dom: 'form[action^="https://formspree.io/f/"]' }],
};
