// Works out the release each technology first shipped in, from git: the
// catalog as it stood at each release in CHANGELOG.md. A release is its
// `v<version>` tag, or, before it is tagged, the commit that gave the
// changelog its heading. `pnpm since` writes the result to src/docs/since.json,
// which the docs read; the site's own build has no git history to ask.
//
// Run it whenever CHANGELOG.md gets a new release. A test fails until then.

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../../../", import.meta.url));
// where the catalog is now, and where it was before it moved
const CATALOG = "apps/extension/src/catalog/catalog.js";
const CATALOGS = [CATALOG, "apps/extension/src/technologies.js"];
export const CHANGELOG = `${ROOT}CHANGELOG.md`;
export const SINCE = fileURLToPath(
	new URL("../src/docs/since.json", import.meta.url),
);

/** Each technology's id, first release first: `{ "1.0.0": [ids] }`. */
export type Since = Record<string, string[]>;

/** The releases in CHANGELOG.md, oldest first, without Unreleased. */
export const releases = (changelog: string) =>
	[...changelog.matchAll(/^## \[(\d+\.\d+\.\d+)\]/gm)]
		.map((match) => match[1])
		.reverse();

const git = (...args: string[]) =>
	execFileSync("git", args, { cwd: ROOT, encoding: "utf8" }).trim();

/** Whether this checkout has the history and tags to work it out. */
export function hasHistory() {
	try {
		return (
			git("rev-parse", "--is-shallow-repository") === "false" &&
			git("tag", "--list", "v*").length > 0
		);
	} catch {
		return false;
	}
}

/** The commit a release is, or undefined while it's only in the working tree. */
function release(version: string) {
	try {
		return git("rev-parse", "--verify", "--quiet", `v${version}^{commit}`);
	} catch {
		const commits = git(
			"log",
			"--format=%H",
			"--reverse",
			`-S## [${version}]`,
			"--",
			"CHANGELOG.md",
		);
		return commits.split("\n").find(Boolean);
	}
}

const ids = (source: string) =>
	[...source.matchAll(/^\t\tid: "([^"]+)"/gm)].map((match) => match[1]);

/** The catalog as it stood at a commit, at whichever path it had then. */
function at(commit: string) {
	for (const path of CATALOGS) {
		// empty, where git show would fail, when the commit has no file there
		if (git("ls-tree", "--name-only", commit, "--", path)) {
			return git("show", `${commit}:${path}`);
		}
	}
	throw new Error(`no catalog at ${commit}`);
}

/** The ids in the catalog at each release, by the first one they're in. */
export function since(): Since {
	const result: Since = {};
	const seen = new Set<string>();
	// technologies taken out since are left out
	const current = new Set(ids(readFileSync(`${ROOT}${CATALOG}`, "utf8")));
	for (const version of releases(readFileSync(CHANGELOG, "utf8"))) {
		const commit = release(version);
		const source = commit
			? at(commit)
			: readFileSync(`${ROOT}${CATALOG}`, "utf8");
		const added = ids(source).filter((id) => current.has(id) && !seen.has(id));
		for (const id of added) seen.add(id);
		if (added.length > 0) result[version] = added;
	}
	return result;
}

export const format = (data: Since) => `${JSON.stringify(data, null, "\t")}\n`;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	if (!hasHistory()) {
		console.error(
			"Needs the full git history and its v* tags: git fetch --tags --unshallow",
		);
		process.exit(1);
	}
	writeFileSync(SINCE, format(since()));
}
