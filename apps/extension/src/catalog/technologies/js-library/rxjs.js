export default {
	id: "rxjs",
	name: "RxJS",
	website: "https://rxjs.dev",
	npm: "rxjs",
	category: "JS library",
	signals: [
		// the message of an error class it defines, which minifiers keep
		{
			script: /\.message\s*=\s*["'`]object unsubscribed["'`]/,
			label: "RxJS's ObjectUnsubscribedError",
		},
		{ js: "rxjs.Observable" },
	],
};
