// Writes how many technologies Prisharp detects, in total and in a table by
// category, each linked to its list on prisharp.com, into the repository's README between the technologies markers, from
// src/technologies.js. The full list lives on prisharp.com, so the README
// stays short as the list grows. A test fails when the two drift, so run
// `pnpm readme` after adding a technology.

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { categories, technologies } from "../src/technologies.js";

export const README = fileURLToPath(
	new URL("../../../README.md", import.meta.url),
);

const START = "<!-- technologies:start -->";
const END = "<!-- technologies:end -->";

const DOCS = "https://prisharp.com/docs/technologies/";

// A category's name as it reads in the docs' address, as apps/web writes it.
const slug = (name) =>
	name
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");

export function list() {
	const rows = categories
		.map((category) => [
			category,
			technologies.filter((tech) => tech.category === category).length,
		])
		.filter(([, count]) => count)
		.map(([category, count]) => [
			`[${category}](${DOCS}#${slug(category)})`,
			String(count),
		]);

	// columns padded to one width, as the formatter writes Markdown tables
	const table = [["Category", "Technologies"], ...rows];
	const widths = [0, 1].map((column) =>
		Math.max(...table.map((row) => row[column].length)),
	);
	const line = ([name, count]) =>
		`| ${name.padEnd(widths[0])} | ${count.padEnd(widths[1])} |`;

	return [
		START,
		"",
		`Prisharp detects ${technologies.length} technologies in ${rows.length} categories. Open one to see them all on [prisharp.com](${DOCS}).`,
		"",
		line(table[0]),
		`| ${"-".repeat(widths[0])} | ${"-".repeat(widths[1])} |`,
		...rows.map(line),
		"",
		END,
	].join("\n");
}

export function render(readme) {
	const start = readme.indexOf(START);
	const end = readme.indexOf(END);
	if (start < 0 || end < 0) throw new Error(`README needs ${START} and ${END}`);
	return readme.slice(0, start) + list() + readme.slice(end + END.length);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	writeFileSync(README, render(readFileSync(README, "utf8")));
}
