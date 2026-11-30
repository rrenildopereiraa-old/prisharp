import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { markdown } from "../../src/popup/markdown.js";
import { packages } from "../../src/popup/packages.js";
import { categories, technologies } from "../../src/catalog/catalog.js";
import { page } from "../helpers.js";

test("the list copies the npm packages found, on one line", () => {
	const found = detect(
		page({
			js: { "next.version": "16.4.6" },
			css: "/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */",
			headers: { server: "Vercel" },
		}),
		technologies,
		categories,
	);
	assert.ok(found.some((tech) => tech.name === "Vercel"));
	const list = packages(found).split(", ");
	assert.ok(list.includes("next"));
	assert.ok(list.includes("react"));
	assert.ok(list.includes("tailwindcss"));
	// a service has no package, and none is listed twice
	assert.ok(!list.some((name) => /vercel/i.test(name)));
	assert.equal(new Set(list).size, list.length);
});

test("the list is empty when nothing found is a package", () => {
	assert.equal(packages([{ name: "Vercel" }, { name: "Stripe" }]), "");
});

test("the list copies as Markdown, in the popup's order, linked, with versions", () => {
	const found = detect(
		page({
			js: { "next.version": "16.4.6" },
			css: "/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */",
		}),
		technologies,
		categories,
	);
	const text = markdown("example.com", found);
	const lines = text.split("\n");
	assert.equal(lines[0], "**example.com** is built with:");
	assert.equal(lines[1], "");
	assert.equal(lines.length, found.length + 2);
	for (const [index, tech] of found.entries()) {
		assert.ok(lines[index + 2].startsWith(`- ${tech.category}: [`));
	}
	assert.ok(
		lines.includes("- App framework: [Next.js](https://nextjs.org) 16.4.6"),
	);
	assert.ok(
		lines.includes(
			"- CSS framework: [Tailwind CSS](https://tailwindcss.com) 4.3.5",
		),
	);
});

test("Markdown leaves out a version it doesn't know and escapes brackets", () => {
	const text = markdown("example.com", [
		{ name: "A [B]", category: "JS library", website: "https://a.dev" },
	]);
	assert.equal(
		text,
		"**example.com** is built with:\n\n- JS library: [A \\[B\\]](https://a.dev)",
	);
});
