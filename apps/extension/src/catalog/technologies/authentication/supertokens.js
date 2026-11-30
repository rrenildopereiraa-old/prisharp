export default {
	id: "supertokens",
	name: "SuperTokens",
	website: "https://supertokens.com",
	category: "Authentication",
	// the session its frontend SDK keeps on the page
	signals: [{ js: "__supertokensSessionRecipe.getAccessTokenPayloadSecurely" }],
};
