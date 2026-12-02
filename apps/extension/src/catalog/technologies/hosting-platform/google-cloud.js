export default {
	id: "google-cloud",
	name: "Google Cloud",
	website: "https://cloud.google.com",
	category: "Hosting platform",
	brand: "google",
	signals: [
		// "1.1 google", the Via its load balancers add
		{ header: ["via", /(?:^|,\s*)1\.1 google(?:,|$)/i] },
		// a file served from Cloud Storage
		{ header: ["x-goog-generation", /^\d+$/] },
	],
};
