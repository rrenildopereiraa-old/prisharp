import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { brands, categories, technologies } from "../../src/catalog/catalog.js";
import {
	CATALOG,
	folder,
	render,
	TECHNOLOGIES,
} from "../../scripts/catalog.mjs";
import { README, render as readme } from "../../scripts/readme.mjs";
import { CHANGELOG, notes } from "../../scripts/notes.mjs";
import { names, page, scripts } from "../helpers.js";

test("every technology is well formed", () => {
	const ids = new Set(technologies.map((tech) => tech.id));
	assert.equal(ids.size, technologies.length, "ids are unique");
	for (const tech of technologies) {
		assert.ok(categories.includes(tech.category), `${tech.id} has a category`);
		assert.ok(new URL(tech.website), `${tech.id} has a website`);
		for (const id of [...(tech.implies ?? []), ...(tech.requires ?? [])]) {
			assert.ok(ids.has(id), `${tech.id} points at ${id}, which exists`);
		}
	}
});

test("every brand is named by more than one technology and has a logo", async () => {
	const { icons } = await import("../../src/catalog/icons.js");
	const ids = new Set(brands.map((brand) => brand.id));
	assert.equal(ids.size, brands.length, "brand ids are unique");
	for (const tech of technologies) {
		if (tech.brand) assert.ok(ids.has(tech.brand), `${tech.id}'s brand exists`);
	}
	for (const brand of brands) {
		const techs = technologies.filter((tech) => tech.brand === brand.id);
		assert.ok(techs.length > 1, `${brand.id} has more than one technology`);
		assert.ok(
			brand.icon in icons,
			`${brand.id}'s logo ${brand.icon} is a file`,
		);
	}
});

test("the list of fingerprints does not read as what it lists", () => {
	// a page that ships this file, as a site about Prisharp might, is built
	// with none of what it describes
	const source = readFileSync(
		new URL("../../src/catalog/catalog.js", import.meta.url),
		"utf8",
	);
	assert.deepEqual(
		names(detect(page({ script: scripts(source) }), technologies)),
		[],
	);
});

// prisharp.com ships every technology's evidence in its scripts, for the
// docs and the popup drawn on its home page. Quoting a fingerprint is not
// using it: none of that text, in a script or in the page, should show a
// technology.
test("a page that quotes the whole catalog shows none of it", () => {
	const plain = (source) => source.replace(/\\(.)/g, "$1");
	const words = [];
	const add = (value) => {
		if (value instanceof RegExp) words.push(plain(value.source), value.source);
		else if (typeof value === "string") words.push(value);
		else if (Array.isArray(value)) value.forEach(add);
		else if (value && typeof value === "object")
			Object.values(value).forEach(add);
	};
	for (const tech of technologies) {
		words.push(tech.id, tech.name, tech.website, tech.category);
		add(tech.signals);
		add(tech.unless ?? []);
	}
	const text = JSON.stringify(words);
	const found = detect(
		page({ url: "https://prisharp.com/", html: text, script: scripts(text) }),
		technologies,
		categories,
	);
	assert.deepEqual(names(found), []);
});

// Technologies whose logo neither Simple Icons nor svgl has, and that show
// their first letter until their own SVG is added to assets/icons/tech. The list
// only shrinks: a new technology must ship with its logo.

test("every technology ships a logo", async () => {
	const { icons } = await import("../../src/catalog/icons.js");
	const missing = technologies
		.filter((tech) => !((tech.icon ?? tech.id) in icons))
		.map((tech) => tech.id);
	assert.deepEqual(missing, []);
});

test("every logo the manifest names is a file", async () => {
	const { icons } = await import("../../src/catalog/icons.js");
	for (const [name, dark] of Object.entries(icons)) {
		assert.ok(
			readFileSync(
				new URL(`../../assets/icons/tech/${name}.svg`, import.meta.url),
			),
			name,
		);
		if (dark) {
			assert.ok(
				readFileSync(
					new URL(`../../assets/icons/tech/${name}-dark.svg`, import.meta.url),
				),
				`${name}-dark`,
			);
		}
	}
});

test("the README lists every technology, as pnpm readme writes it", () => {
	const text = readFileSync(README, "utf8");
	assert.equal(text, readme(text), "run pnpm readme");
});

test("the CHANGELOG has a section for the manifest's version", () => {
	const { version } = JSON.parse(
		readFileSync(new URL("../../manifest.json", import.meta.url), "utf8"),
	);
	assert.ok(
		notes(readFileSync(CHANGELOG, "utf8"), version),
		`add ## [${version}] to CHANGELOG.md`,
	);
});

// Services, hosts and CDNs aren't installed from npm, so they name no package.
const NO_PACKAGE = [
	"Website builder",
	"WordPress plugin",
	"AI builder",
	"Hosting platform",
	"CDN",
	"Web server",
	"Font service",
	"Payments",
	"Analytics",
	"A/B testing",
	"Monitoring",
	"Ads & tags",
	"Paywall",
	"Bot protection",
	"Cookie consent",
	"Customer support",
	"Comments",
	"Product tours",
	"Forms & scheduling",
	"Hiring",
	"Reviews",
	"Email & push",
	"Translation",
	"Accessibility",
];

test("names an npm package only for what is one, as npm spells it", () => {
	const packages = technologies.filter((tech) => tech.npm);
	assert.ok(packages.length > 100);
	for (const tech of packages) {
		assert.ok(!NO_PACKAGE.includes(tech.category), tech.name);
		assert.match(tech.npm, /^(@[a-z0-9][\w.-]*\/)?[a-z0-9][\w.-]*$/, tech.name);
	}
	assert.equal(technologies.find((tech) => tech.id === "react").npm, "react");
	assert.equal(
		technologies.find((tech) => tech.id === "vercel").npm,
		undefined,
	);
});

test("catalog.js is what pnpm catalog writes from the technologies' files", () => {
	assert.equal(readFileSync(CATALOG, "utf8"), render(), "run pnpm catalog");
});

test("each technology is a file of its own, named by its id, in its category's folder", async () => {
	for (const tech of technologies) {
		const file = `${TECHNOLOGIES}/${folder(tech.category)}/${tech.id}.js`;
		const { default: entry } = await import(file);
		assert.deepEqual(entry, tech, file);
	}
});
