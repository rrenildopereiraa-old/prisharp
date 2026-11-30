export default {
	id: "cloudinary",
	name: "Cloudinary",
	website: "https://cloudinary.com",
	category: "CDN",
	signals: [
		// a file by the account's cloud name, then how it is served, or its
		// shorter address for images and videos
		{
			resource:
				/\/\/res\.cloudinary\.com\/[\w-]+\/(?:(?:image|video|raw)\/(?:upload|fetch|private)|images|videos)\//,
		},
		// or from a host of the account's own
		{
			resource: /\/\/[\w-]+-res\.cloudinary\.com\/(?:image|video)\/upload\//,
		},
	],
};
