export default {
	id: "aws",
	name: "Amazon Web Services",
	website: "https://aws.amazon.com",
	category: "Hosting platform",
	brand: "amazon",
	signals: [
		// Elastic Load Balancing names itself: awselb/2.0 for an
		// Application Load Balancer, awselb for a Classic one
		{ header: ["server", /^awselb(?:\/[\d.]+)?$/] },
		// API Gateway's request id
		{ header: ["x-amz-apigw-id", /./] },
	],
};
