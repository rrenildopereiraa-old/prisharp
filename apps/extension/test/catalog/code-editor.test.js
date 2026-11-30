import { test } from "vite-plus/test";
import { finds } from "../helpers.js";

test("code editors, from the editor they draw and their globals", () => {
	finds([
		{ name: "Monaco Editor", page: { js: { "monaco.editor": true } } },
		{ name: "Monaco Editor", page: { dom: { ".monaco-editor|": true } } },
		{
			name: "CodeMirror",
			version: "5.65.21",
			page: { js: { "CodeMirror.version": "5.65.21" } },
		},
		{ name: "CodeMirror", page: { dom: { ".cm-editor .cm-content|": true } } },
		{
			name: "CodeMirror",
			page: { dom: { ".CodeMirror .CodeMirror-code|": true } },
		},
		{
			name: "Ace",
			version: "1.45.2",
			page: { js: { "ace.version": "1.45.2" } },
		},
		{ name: "Ace", page: { dom: { ".ace_editor|": true } } },
		{
			name: "Sandpack",
			page: {
				resources: [
					"https://2-19-8-sandpack.codesandbox.io/static/js/sandbox.js",
				],
			},
		},
		{
			name: "Sandpack",
			page: {
				resources: ["https://786946de.sandpack-bundler-4bw.pages.dev/index.js"],
			},
		},
		{ name: "Sandpack", page: { dom: { ".sp-wrapper .sp-layout|": true } } },
	]);
});
