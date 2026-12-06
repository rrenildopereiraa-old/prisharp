export default {
	id: "sophi",
	name: "Sophi",
	website: "https://www.sophi.io",
	category: "Paywall",
	// its script that decides when to show the paywall
	signals: [
		{
			resource:
				/\/\/cdn\.sophi\.io\/(?:assets\/demeter|sdks\/paywall)\/|\/\/paywall\.sophi\.io\//,
		},
	],
};
