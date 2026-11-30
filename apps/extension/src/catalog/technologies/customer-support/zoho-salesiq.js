export default {
	id: "zoho-salesiq",
	name: "Zoho SalesIQ",
	website: "https://www.zoho.com/salesiq/",
	category: "Customer support",
	icon: "zoho",
	signals: [
		{ js: "$zoho.salesiq" },
		{ resource: /salesiq\.zoho(?:public)?\.[a-z.]+\/widget/ },
	],
};
