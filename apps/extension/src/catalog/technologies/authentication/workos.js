export default {
	id: "workos",
	name: "WorkOS",
	website: "https://workos.com",
	category: "Authentication",
	signals: [
		// where its AuthKit client signs a visitor in
		{ resource: /\/\/api\.workos\.com\/user_management\// },
		// that client bundled into a site's code: the names it keeps a
		// visitor's session under, which minifiers keep
		{
			script: /["'`]workos:(?:code-verifier|refresh-token)["'`]/,
			label: "its AuthKit client's storage keys",
		},
	],
};
