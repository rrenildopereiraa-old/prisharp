export default {
	id: "linkedin-insight",
	name: "LinkedIn Insight Tag",
	website: "https://business.linkedin.com/marketing-solutions/insight-tag",
	category: "Ads & tags",
	icon: "linkedin",
	signals: [
		// the partner ids its snippet pushes for insight.min.js to read
		{ js: "_linkedin_data_partner_ids" },
		{ resource: /snap\.licdn\.com\/li\.lms-analytics\/insight/ },
	],
};
