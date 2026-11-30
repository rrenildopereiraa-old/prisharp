import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect, probes } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, page, scripts } from "../helpers.js";

test("a key that only starts like Preact's is not Preact", () => {
	const wanted = probes(technologies);
	assert.ok(wanted.domKeyExact.includes("__k"));
	assert.ok(!wanted.domKey.includes("__k"));
});

test("Solid 2, from the keys it renamed", () => {
	finds([
		{ name: "Solid", version: "2", page: { domKey: ["_$$click"] } },
		{
			name: "Solid",
			version: "2",
			page: {
				js: { _$HY: true },
				script: scripts('const $$EVENT_OWNER = "_$SOLID_EVENT_OWNER";'),
			},
		},
	]);
	// Solid 1 still shows, with no version it doesn't leave
	const one = detect(
		page({ js: { _$HY: true }, domKey: ["$$click"] }),
		technologies,
	).find((tech) => tech.name === "Solid");
	assert.ok(one);
	assert.equal(one.version, undefined);
});
