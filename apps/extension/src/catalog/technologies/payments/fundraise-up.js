export default {
	id: "fundraise-up",
	name: "Fundraise Up",
	website: "https://fundraiseup.com",
	category: "Payments",
	// its donation form scripts
	signals: [
		{
			resource:
				/\/\/(?:static|cdn)\.fundraiseup\.com\/(?:elementsApi|checkout|w)\.|\/\/cdn\.fundraiseup\.com\/widget\//,
		},
	],
};
