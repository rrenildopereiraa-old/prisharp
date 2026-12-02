import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { grouped, short } from "../../src/popup/groups.js";
import { markdown } from "../../src/popup/markdown.js";
import { packages } from "../../src/popup/packages.js";
import { brands, categories, technologies } from "../../src/catalog/catalog.js";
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

// What theverge.com and vercel.com leave, among others: Google's analytics,
// tags and ads, and Next.js with its App Router on Vercel.
const site = () =>
	detect(
		page({
			js: { "next.version": "16.4.6", next: { router: {} } },
			resources: [
				"https://www.googletagmanager.com/gtm.js?id=GTM-1",
				"https://www.googletagmanager.com/gtag/js?id=G-1",
				"https://securepubads.g.doubleclick.net/tag/js/gpt.js",
			],
			headers: { server: "Vercel" },
		}),
		technologies,
		categories,
	);

const byText = (a, b) => String(a).localeCompare(String(b));

const ids = (techs) => techs.map((tech) => tech.id);

test("grouped by category, a category is a group in the list's order", () => {
	const found = site();
	const groups = grouped(found, brands, "category");
	const order = groups.map((group) => categories.indexOf(group.label));
	assert.deepEqual(
		order,
		[...order].sort((a, b) => a - b),
	);
	// every technology once, under its own category
	assert.deepEqual(
		groups.flatMap((group) => ids(group.techs)),
		ids(found),
	);
	for (const group of groups) {
		assert.ok(group.techs.every((tech) => tech.category === group.label));
	}
});

test("grouped by brand, a brand found more than once is a group, the rest Other", () => {
	const found = site();
	const groups = grouped(found, brands, "brand");
	const google = groups.find((group) => group.label === "Google");
	assert.equal(google.brand.id, "google");
	assert.ok(ids(google.techs).includes("google-analytics"));
	assert.ok(ids(google.techs).includes("google-tag-manager"));
	assert.equal(groups.at(-1).label, "Other");
	// every technology once
	assert.deepEqual(
		groups.flatMap((group) => ids(group.techs)).sort(byText),
		ids(found).sort(byText),
	);
	// a brand found once is not a group
	assert.ok(
		!groups.some((group) => group.techs.length < 2 && group.label !== "Other"),
	);
});

test("grouped by none, the list is as found, with no heading", () => {
	const found = site();
	const groups = grouped(found, brands, "none");
	assert.equal(groups.length, 1);
	assert.equal(groups[0].label, undefined);
	assert.deepEqual(ids(groups[0].techs), ids(found));
});

test("a technology's short name drops its brand's", () => {
	const google = brands.find((brand) => brand.id === "google");
	assert.equal(short({ name: "Google Tag Manager" }, google), "Tag Manager");
	assert.equal(short({ name: "reCAPTCHA" }, google), "reCAPTCHA");
	assert.equal(short({ name: "Google" }, google), "Google");
});

test("Markdown grouped by brand puts a brand's technologies on one line", () => {
	const found = site();
	const lines = markdown("example.com", found, brands, "brand").split("\n");
	const google = lines.find((line) => line.startsWith("- Google: "));
	assert.ok(google.includes("[Google Analytics]("));
	assert.ok(google.includes("[Google Tag Manager]("));
	assert.ok(!lines.some((line) => line.startsWith("- Analytics: [Google")));
});
