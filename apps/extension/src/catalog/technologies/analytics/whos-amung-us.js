export default {
	id: "whos-amung-us",
	name: "whos.amung.us",
	website: "https://whos.amung.us",
	category: "Analytics",
	// its counter, and the badge that shows who's online
	signals: [
		{
			resource: /\/\/whos\.amung\.us\/(?:pingjs\/|\w*widget\/|p\d*\/widget\/)/,
		},
	],
};
