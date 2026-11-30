export default {
	id: "vaadin",
	name: "Vaadin",
	website: "https://vaadin.com",
	category: "Component library",
	// each of its web components registers here, with its version
	signals: [{ js: "Vaadin.registrations.0.version", version: true }],
};
