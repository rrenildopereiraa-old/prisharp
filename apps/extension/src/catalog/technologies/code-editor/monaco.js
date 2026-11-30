export default {
	id: "monaco",
	name: "Monaco Editor",
	website: "https://microsoft.github.io/monaco-editor/",
	npm: "monaco-editor",
	category: "Code editor",
	icon: "microsoft",
	signals: [
		{ js: "monaco.editor" },
		// the element it draws each editor in
		{ dom: ".monaco-editor" },
		{ resource: /monaco-editor@(\d+\.\d+\.\d+)/ },
	],
};
