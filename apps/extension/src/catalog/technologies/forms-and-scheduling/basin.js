export default {
	id: "basin",
	name: "Basin",
	website: "https://usebasin.com",
	category: "Forms & scheduling",
	signals: [
		// a form that posts to its endpoint
		{ dom: 'form[action^="https://usebasin.com/f/"]' },
		// a site's own code that sends a form there
		{
			script: /\/\/usebasin\.com\/f\//,
			label: "a form sent to its endpoint",
		},
	],
};
