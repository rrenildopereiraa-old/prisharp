export default {
	id: "privy",
	name: "Privy",
	website: "https://www.privy.io",
	category: "Authentication",
	// the app's own sign-in service, which its SDK calls and frames
	signals: [{ resource: /\/\/auth\.privy\.io\// }],
};
