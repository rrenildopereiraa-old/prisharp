export default {
	id: "dreamdata",
	name: "Dreamdata",
	website: "https://dreamdata.io",
	category: "Analytics",
	// its analytics script, and the visits it sends
	signals: [
		{
			resource:
				/\/\/cdn\.dreamdata\.cloud\/(?:scripts\/analytics\/|api\/v\d+\/p\b)/,
		},
	],
};
