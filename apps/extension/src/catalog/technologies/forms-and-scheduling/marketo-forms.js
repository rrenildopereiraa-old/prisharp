export default {
	id: "marketo-forms",
	name: "Marketo Forms",
	website: "https://business.adobe.com/products/marketo.html",
	icon: "adobe",
	category: "Forms & scheduling",
	brand: "adobe",
	signals: [
		// Forms 2.0, served from the site's Marketo landing page domain
		{ js: "MktoForms2.loadForm" },
		{ resource: /\/js\/forms2\/js\/forms2(?:\.min)?\.js/ },
	],
};
