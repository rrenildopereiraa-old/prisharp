export default {
	id: "svelte",
	name: "Svelte",
	website: "https://svelte.dev",
	npm: "svelte",
	category: "UI framework",
	signals: [
		{ js: "__svelte.v", version: true },
		// Every component adds its version to that set.
		{
			script:
				/__svelte(?:\?\?|\|\|)=\{\}\)\.v(?:\?\?|\|\|)=new Set\)\.add\([`'"]([\d.]+)/,
		},
	],
};
