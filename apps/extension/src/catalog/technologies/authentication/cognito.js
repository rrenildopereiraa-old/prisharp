export default {
	id: "cognito",
	name: "Amazon Cognito",
	website: "https://aws.amazon.com/cognito",
	icon: "aws",
	category: "Authentication",
	brand: "amazon",
	signals: [
		{
			resource:
				/cognito-idp\.[a-z0-9-]+\.amazonaws\.com|\.auth\.[a-z0-9-]+\.amazoncognito\.com/,
		},
	],
};
