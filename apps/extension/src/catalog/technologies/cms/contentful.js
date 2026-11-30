export default {
	id: "contentful",
	name: "Contentful",
	website: "https://www.contentful.com",
	category: "CMS",
	// Each CMS below serves a site's images and files from its own host,
	// which no other tool uses. They are read straight, or inside the
	// address of an image proxy such as Next.js's, which writes the URL
	// it wraps encoded: //host/ as %2F%2Fhost%2F.
	signals: [
		{
			resource:
				/(?:\/\/|%2F%2F)(?:images|videos|downloads|assets)\.ctfassets\.net(?:\/|%2F)\w+(?:\/|%2F)/,
		},
	],
};
