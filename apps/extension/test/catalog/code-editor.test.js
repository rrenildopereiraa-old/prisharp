import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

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

// getbootstrap.com bundles its SDK, to open the docs' examples in it
test("StackBlitz from a project in a frame, or its SDK in a site's code", () => {
	finds([
		{
			name: "StackBlitz",
			page: { dom: { 'iframe[src^="https://stackblitz.com/"]|': true } },
		},
		{
			name: "StackBlitz",
			page: {
				script: scripts(
					"i=`https://stackblitz.com`,a=[`angular-cli`,`create-react-app`,`html`,`javascript`,`node`,`polymer`,`typescript`,`vue`]",
				),
			},
		},
	]);
	// a consent tool's list of embeds, and a link in a comment
	const found = names(
		detect(
			page({
				script: scripts(
					'{"stackblitz.com":`StackBlitz editor embed`} // playground: stackblitz.com/edit/countup-typescript',
				),
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("StackBlitz"));
});
