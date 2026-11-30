export default {
	id: "eventbrite",
	name: "Eventbrite",
	website: "https://www.eventbrite.com",
	category: "Forms & scheduling",
	// the checkout widget that sells tickets on the site's own page
	signals: [
		{
			resource: /\/\/www\.eventbrite\.[\w.]+\/static\/widgets\/eb_widgets\.js/,
		},
		{ js: "EBWidgets.createWidget" },
	],
};
