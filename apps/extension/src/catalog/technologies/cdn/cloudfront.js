export default {
	id: "cloudfront",
	name: "Amazon CloudFront",
	website: "https://aws.amazon.com/cloudfront",
	category: "CDN",
	icon: "aws",
	implies: ["aws"],
	signals: [
		{ header: ["x-amz-cf-id", /./] },
		{ header: ["via", /cloudfront/i] },
	],
};
