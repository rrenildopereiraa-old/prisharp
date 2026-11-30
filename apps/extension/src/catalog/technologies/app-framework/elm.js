export default {
	id: "elm",
	name: "Elm",
	website: "https://elm-lang.org",
	category: "App framework",
	signals: [
		// the key its virtual DOM sets on elements with events, which stays
		// after an Elm app replaces the page it was inlined in
		{ domKey: "elm_event_node_ref" },
		// the hint link its compiled code builds errors from, even
		// optimized: "…/hints/" + n + ".md". The link alone is only a
		// mention, as on a page that lists Elm's evidence.
		{
			script: /github\.com\/elm\/core\/blob\/1\.0\.0\/hints\/["'`]\s*\+/,
			label: "github.com/elm/core/blob/1.0.0/hints",
		},
		{
			html: /github\.com\/elm\/core\/blob\/1\.0\.0\/hints\/["'`]\s*\+/,
			label: "github.com/elm/core/blob/1.0.0/hints",
		},
		{ js: "Elm", weight: 50 },
	],
};
