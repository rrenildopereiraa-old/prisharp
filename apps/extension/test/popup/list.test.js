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

const ids = (rows) =>
	rows.map((row) => (row.tech ? row.tech.id : row.techs.map((t) => t.id)));

test("grouped by category, a category is a group in the list's order", () => {
	const found = site();
	const groups = grouped(found, brands, "category");
	const order = groups.map((group) => categories.indexOf(group.label));
	assert.deepEqual(
		order,
		[...order].sort((a, b) => a - b),
	);
	assert.equal(
		groups.reduce((sum, group) => sum + group.count, 0),
		found.length,
	);
	// two of Google's in Ads & tags share a row; Google Analytics is alone in
	// Analytics
	const ads = groups.find((group) => group.label === "Ads & tags");
	const google = ads.rows.find((row) => row.brand?.id === "google");
	assert.ok(google.techs.length > 1);
	const analytics = groups.find((group) => group.label === "Analytics");
	assert.ok(analytics.rows.some((row) => row.tech?.id === "google-analytics"));
});

test("grouped by brand, a brand found more than once is a group, the rest Other", () => {
	const found = site();
	const groups = grouped(found, brands, "brand");
	const google = groups.find((group) => group.label === "Google");
	assert.ok(google.rows.some((row) => row.tech.id === "google-analytics"));
	assert.ok(google.rows.some((row) => row.tech.id === "google-tag-manager"));
	assert.equal(groups.at(-1).label, "Other");
	// every technology once
	assert.deepEqual(
		groups.flatMap((group) => ids(group.rows)).sort(byText),
		found.map((tech) => tech.id).sort(byText),
	);
	// a brand found once is not a group
	assert.ok(
		!groups.some((group) => group.count < 2 && group.label !== "Other"),
	);
});

test("grouped by none, the list is as found", () => {
	const found = site();
	const [only] = grouped(found, brands, "none");
	assert.deepEqual(
		ids(only.rows),
		found.map((tech) => tech.id),
	);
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
