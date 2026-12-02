export default {
	id: "microsoft-entra",
	name: "Microsoft Entra ID",
	website:
		"https://www.microsoft.com/security/business/identity-access/microsoft-entra-id",
	icon: "microsoft",
	category: "Authentication",
	brand: "microsoft",
	signals: [
		{
			resource:
				/login\.microsoftonline\.com|aadcdn\.msauth\.net|alcdn\.msauth\.net/,
		},
	],
};
