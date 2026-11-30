// What the tests share: a page snapshot to fill in, and ways to read what
// `detect` finds on it.

import assert from "node:assert/strict";
import { detect, probes } from "../src/engine/detect.js";
import { technologies } from "../src/catalog/catalog.js";

export const page = (overrides = {}) => ({
	url: "https://example.com/",
	js: {},
	jsPrefix: [],
	dom: {},
	domKey: [],
	attrPrefix: [],
	classes: [],
	resources: [],
	meta: {},
	headers: {},
	html: "",
	css: "",
	script: {},
	file: [],
	...overrides,
});

export const names = (found) =>
	found.map((tech) => [tech.name, tech.version].filter(Boolean).join(" "));

// what the collector finds when the page loaded these scripts
export const scripts = (...texts) => {
	const hits = {};
	for (const { source, flags } of probes(technologies).script) {
		const match = texts
			.map((text) => new RegExp(source, flags).exec(text))
			.find(Boolean);
		if (match) hits[`${source}/${flags}`] = match[1] ?? true;
	}
	return hits;
};

// Each case is what one real site that uses the technology leaves: the
// global its script sets, or the address it loads from.
export const finds = (cases) => {
	for (const { name, version, page: overrides } of cases) {
		const found = detect(page(overrides), technologies).find(
			(tech) => tech.name === name,
		);
		assert.ok(found, `${name} from ${JSON.stringify(overrides)}`);
		if (version) assert.equal(found.version, version, name);
	}
};
