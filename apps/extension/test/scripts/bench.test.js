import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { judge, key, score } from "../../scripts/bench.mjs";

const results = {
	sites: {
		"https://a.example/": {
			prisharp: [
				{ name: "Next.js", version: "15.0.0" },
				{ name: "Tailwind CSS" },
			],
			wappalyzer: [{ name: "Nextjs" }, { name: "HTTP/3" }, { name: "jQuery" }],
		},
		"https://b.example/": { error: "timed out" },
	},
};

test("the same technology matches across the two tools' spellings", () => {
	assert.equal(key("Next.js"), key("Nextjs"));
	const rows = judge(results, {}, {});
	const next = rows.find((row) => row.name === "Next.js");
	assert.equal(next.prisharp, "15.0.0");
	assert.equal(next.wappalyzer, true);
	assert.equal(next.verdict, "right", "both found it");
});

test("what only one tool found waits for a verdict, and the score leaves it out", () => {
	const rows = judge(results, {}, {});
	assert.equal(rows.length, 4, "a site that couldn't be opened has no rows");
	const total = score(rows);
	assert.equal(total.unchecked, 3);
	assert.deepEqual(total.prisharp, {
		right: 1,
		wrong: 0,
		missed: 0,
		versions: 1,
	});
});

test("verdicts score each tool's right, wrong and missed", () => {
	const verdicts = {
		"https://a.example/": {
			"Tailwind CSS": "right",
			"HTTP/3": "ignore",
			jQuery: "wrong",
		},
	};
	const total = score(judge(results, verdicts, {}));
	assert.equal(total.unchecked, 0);
	assert.deepEqual(total.prisharp, {
		right: 2,
		wrong: 0,
		missed: 0,
		versions: 1,
	});
	assert.deepEqual(total.wappalyzer, {
		right: 1,
		wrong: 1,
		missed: 1,
		versions: 0,
	});
});

test("a verdict under * holds on every site, and aliases join two names", () => {
	const rows = judge(
		results,
		{ "*": { "HTTP/3": "ignore" } },
		{ Nextjs: "Next.js" },
	);
	assert.equal(rows.find((row) => row.name === "HTTP/3").verdict, "ignore");
	assert.equal(rows.filter((row) => row.name === "Next.js").length, 1);
});
