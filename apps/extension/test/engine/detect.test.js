import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect, probes } from "../../src/engine/detect.js";
import { categories, technologies } from "../../src/catalog/catalog.js";
import { names, page, scripts } from "../helpers.js";

test("probes ask the page only for what signals need", () => {
	const asked = probes(technologies);
	assert.ok(asked.js.includes("next.version"));
	assert.ok(asked.jsPrefix.includes("__sveltekit_"));
	assert.ok(asked.domKey.includes("__reactFiber$"));
	assert.ok(asked.dom.some((probe) => probe.attr === "ng-version"));
});

test("each finding carries the evidence that matched", () => {
	const found = detect(
		page({
			js: { "next.version": "16.4.2" },
			headers: { "x-vercel-id": "gru1::x" },
		}),
		technologies,
		categories,
	);
	const evidence = (id) => found.find((tech) => tech.id === id).evidence;
	assert.deepEqual(evidence("nextjs"), [
		{
			kind: "Global",
			text: "window.next.version",
			value: "16.4.2",
			where: {
				from: "window",
				before: "window.",
				match: "next.version",
				after: ' = "16.4.2"',
			},
		},
	]);
	assert.deepEqual(evidence("react"), [
		{ kind: "Comes with", text: "Next.js" },
	]);
	assert.deepEqual(evidence("vercel"), [
		{
			kind: "Header",
			text: "x-vercel-id",
			value: "gru1::x",
			where: {
				from: "https://example.com/",
				before: "x-vercel-id: ",
				match: "gru1::x",
				after: "",
			},
		},
	]);
});

test("evidence says where it came from, with the text around it", () => {
	const css = `.a{color:red}\n/*! tailwindcss v4.1.0 | MIT License */`;
	const found = detect(
		page({
			css,
			cssFiles: [
				{ from: "https://example.com/", start: 0, length: 13 },
				{ from: "https://example.com/app.css", start: 14, length: 40 },
			],
			resources: [
				"https://cdn.jsdelivr.net/npm/alpinejs@3.14.1/dist/cdn.min.js",
			],
		}),
		technologies,
	);
	const where = (id) =>
		found.find((tech) => tech.id === id)?.evidence.map((item) => item.where);
	const tailwind = where("tailwindcss")[0];
	assert.equal(tailwind.from, "https://example.com/app.css");
	assert.match(tailwind.match, /tailwindcss/);
	assert.ok(
		`${tailwind.before}${tailwind.match}${tailwind.after}`.includes("/*!"),
	);
	const jsdelivr = where("jsdelivr")[0];
	assert.equal(
		jsdelivr.from,
		"https://cdn.jsdelivr.net/npm/alpinejs@3.14.1/dist/cdn.min.js",
	);
	assert.match(jsdelivr.match, /jsdelivr/);
});

test("evidence on elements carries their count and a way to find them", () => {
	const spot = {
		count: 2,
		elements: ["html > :nth-child(2) > :nth-child(1)"],
		before: "<div ",
		match: 'id="___gatsby"',
		after: ">",
	};
	const found = detect(
		page({
			dom: { "#___gatsby|": true },
			where: { dom: { "#___gatsby|": spot } },
		}),
		technologies,
	);
	const gatsby = found.find((tech) => tech.id === "gatsby");
	const element = gatsby.evidence.find((item) => item.text === "#___gatsby");
	assert.deepEqual(element?.where, spot);
	// a snapshot without places still gives its evidence, without them
	const bare = detect(page({ dom: { "#___gatsby|": true } }), technologies);
	const plain = bare
		.find((tech) => tech.id === "gatsby")
		.evidence.find((item) => item.text === "#___gatsby");
	assert.equal(plain.where, undefined);
});

test("a weak signal alone is not enough", () => {
	const html =
		'<script type="module" crossorigin src="/assets/index-XFbPZZqc.js"></script>';
	assert.deepEqual(names(detect(page({ html }), technologies)), []);

	const script = scripts(
		"(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return",
	);
	assert.deepEqual(names(detect(page({ html, script }), technologies)), [
		"Vite",
		"Rolldown",
	]);
});

test("versions come from attributes, sets and generators", () => {
	const found = detect(
		page({
			dom: { "[ng-version]|ng-version": "20.1.0" },
			js: { "__svelte.v": "5" },
			meta: { generator: "Astro v6.4.8" },
		}),
		technologies,
		categories,
	);
	assert.deepEqual(names(found), [
		"Astro 6.4.8",
		"Svelte 5",
		"Angular 20.1.0",
		"Vite",
	]);
});

test("a version drops its build metadata", () => {
	const found = names(
		detect(
			page({ dom: { "[ng-version]|ng-version": "22.2.6+sha-2267937" } }),
			technologies,
		),
	);
	assert.deepEqual(found, ["Angular 22.2.6"]);
});

test("a 0.0.0 banner from a build from source is no version", () => {
	const css =
		"/*! tailwindcss v0.0.0 | MIT License | https://tailwindcss.com */";
	assert.deepEqual(names(detect(page({ css }), technologies)), [
		"Tailwind CSS",
	]);
});

// a custom jQuery build lists the modules it leaves out after its version
test("a version ends at the first space", () => {
	const found = names(
		detect(
			page({
				js: {
					"jQuery.fn.jquery":
						"3.6.3 -ajax,-ajax/jsonp,-ajax/load,-effects,-effects/Tween",
				},
			}),
			technologies,
		),
	);
	assert.ok(found.includes("jQuery 3.6.3"), found.join(", "));
});
