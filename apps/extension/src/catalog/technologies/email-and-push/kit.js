export default {
	id: "kit",
	name: "Kit",
	website: "https://kit.com",
	category: "Email & push",
	signals: [
		// the script of a sign-up form, on the creator's own page
		{
			resource:
				/[\w-]+\.(?:ck\.page|kit\.com)\/[\da-f]{10}\/index\.js|f\.convertkit\.com\//,
		},
	],
};
