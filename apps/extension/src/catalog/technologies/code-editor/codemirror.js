export default {
	id: "codemirror",
	name: "CodeMirror",
	website: "https://codemirror.net",
	npm: "codemirror",
	category: "Code editor",
	signals: [
		// version 5 keeps its API, and its version, on a global
		{ js: "CodeMirror.version", version: true },
		// the editor and its content, as versions 6 and 5 draw them
		{ dom: ".cm-editor .cm-content" },
		{ dom: ".CodeMirror .CodeMirror-code" },
	],
};
