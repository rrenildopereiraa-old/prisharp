export default {
	id: "amazon-s3",
	name: "Amazon S3",
	website: "https://aws.amazon.com/s3",
	category: "Hosting platform",
	brand: "amazon",
	icon: "aws",
	implies: ["aws"],
	signals: [
		{ header: ["server", /^AmazonS3$/] },
		{ header: ["x-amz-bucket-region", /./] },
	],
};
