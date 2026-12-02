export default {
	id: "cloudfront",
	name: "Amazon CloudFront",
	website: "https://aws.amazon.com/cloudfront",
	category: "CDN",
	brand: "amazon",
	icon: "aws",
	implies: ["aws"],
	signals: [
		{ header: ["x-amz-cf-id", /./] },
		{ header: ["via", /cloudfront/i] },
	],
};
