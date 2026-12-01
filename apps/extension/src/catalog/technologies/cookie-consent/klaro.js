export default {
	id: "klaro",
	name: "Klaro",
	website: "https://klaro.org",
	category: "Cookie consent",
	signals: [
		{ js: "klaro.renderContextualConsentNotices" },
		// its script, self-hosted or from KIProtect, who make it
		{ resource: /\/klaro(?:-no-css|-no-translations)?(?:\.min)?\.js(?:\?|$)/ },
		// the version it reports, which its build writes into the code
		{
			script: /==="v(\d+\.\d+\.\d+)"\[0\]\?"v\1"\.slice\(1\)/,
			label: "Klaro's version",
		},
	],
};
