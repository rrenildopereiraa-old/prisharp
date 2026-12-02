export default {
	id: "hubspot-chat",
	name: "HubSpot Chat",
	website: "https://www.hubspot.com/products/crm/live-chat",
	category: "Customer support",
	brand: "hubspot",
	icon: "hubspot",
	signals: [
		{ js: "HubSpotConversations" },
		{ resource: /js\.usemessages\.com\/conversations-embed\.js/ },
	],
};
