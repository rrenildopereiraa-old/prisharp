import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

test("Tailwind CSS reads its version from the banner", () => {
	const css =
		"/*! tailwindcss v4.3.3 | MIT License | https://tailwindcss.com */";
	assert.deepEqual(names(detect(page({ css }), technologies)), [
		"Tailwind CSS 4.3.3",
	]);
});

test("Stylecent shows from its stylesheet or its classes", () => {
	const css = ".ai\\:c{align-items:center}.d\\:f{display:flex}";
	assert.deepEqual(names(detect(page({ css }), technologies)), ["Stylecent"]);
	assert.deepEqual(
		names(detect(page({ classes: ["d:f", "jc:sb"] }), technologies)),
		["Stylecent"],
	);
	assert.deepEqual(names(detect(page({ classes: ["d:f"] }), technologies)), []);
});

test("Stylecent shows from its config on a dev server", () => {
	const found = names(
		detect(page({ file: ["/stylecent.config.mjs"] }), technologies),
	);
	assert.deepEqual(found, ["Stylecent"]);
});

test("Tailwind CSS shows without its banner", () => {
	// as Next.js minifies Tailwind v4, and as Tailwind v3 resets its variables
	const v4 =
		'@layer properties{@supports ((-webkit-hyphens:none)){*{--tw-font-weight:initial;--tw-shadow:0 0 #0000}}}@property --tw-shadow{syntax:"*";inherits:false}';
	const v3 =
		"*,:after,:before{--tw-border-spacing-x:0;--tw-ring-offset-shadow:0 0 #0000}";
	assert.deepEqual(names(detect(page({ css: v4 }), technologies)), [
		"Tailwind CSS",
	]);
	assert.deepEqual(names(detect(page({ css: v3 }), technologies)), [
		"Tailwind CSS",
	]);
});

test("a stylesheet that only names its animations like Animate.css's is not it", () => {
	const found = names(
		detect(
			page({
				css: ".animated{animation-duration:1s}@keyframes bounce{}",
				classes: ["animated"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Animate.css"));
});

test("CSS frameworks, from their globals and the variables they write", () => {
	finds([
		{
			name: "UIkit",
			version: "3.25.31",
			page: { js: { "UIkit.version": "3.25.31" } },
		},
		{
			name: "Foundation",
			version: "6.3.1",
			page: { js: { "Foundation.version": "6.3.1" } },
		},
		{
			name: "Pico CSS",
			version: "2.1.1",
			page: {
				css: "/*! Pico CSS ✨ v2.1.1 | MIT License | https://picocss.com */",
			},
		},
		{
			name: "Pico CSS",
			page: { css: ":root{--pico-font-family-emoji:x;--pico-line-height:1.5}" },
		},
		{
			name: "UnoCSS",
			page: { css: '*,:before,:after{--un-rotate:0;--un-content:""}' },
		},
		{ name: "Panda CSS", page: { css: ":root{--made-with-panda:'🐼'}" } },
	]);
});

test("Bootstrap's stylesheet by name, but not a file of the site's own called bootstrap.js", () => {
	const found = names(
		detect(
			page({
				resources: ["https://example.com/assets/styles/bootstrap.min.css"],
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Bootstrap"), found.join(", "));
	for (const url of [
		"https://clerk.example.com/npm/@clerk/clerk-js@5/dist/bootstrap.js?v=6.48.1",
		"https://example.com/scripts/posthog-bootstrap.js",
	]) {
		assert.ok(
			!names(detect(page({ resources: [url] }), technologies)).includes(
				"Bootstrap",
			),
			url,
		);
	}
});

test("Tailwind CSS v3 from its reset, with its banner gone", () => {
	const on = (css) => names(detect(page({ css }), technologies));
	assert.ok(
		on(
			'*,:before,:after{box-sizing:border-box;border:0 solid}:before,:after{--tw-content:""}',
		).includes("Tailwind CSS"),
	);
	assert.ok(on("::before,::after{--tw-content:''}").includes("Tailwind CSS"));
	// a site's own variable of that name, set to something else
	assert.ok(!on(".x{--tw-content:none}").includes("Tailwind CSS"));
});

// uwaterloo.ca's stylesheet carries its variables
test("Open Props from its variables and their values", () => {
	finds([
		{
			name: "Open Props",
			page: {
				css: ":where(html){--ease-squish-1:cubic-bezier(0.5,-0.1,0.1,1.5);--ease-squish-2:cubic-bezier(0.5,-0.3,0.1,1.5)}",
			},
		},
		{
			name: "Open Props",
			page: { css: ":where(html){--size-fluid-1:clamp(.5rem,1vw,1rem)}" },
		},
	]);
	// a site's own variables with the same names and other values
	const found = names(
		detect(
			page({
				css: ":root{--gradient-1:#f6f3f1;--size-fluid-1:clamp(1rem,2vw,2rem);--ease-squish-1:ease-in}",
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Open Props"));
});
