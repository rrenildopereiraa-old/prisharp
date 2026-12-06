import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

test("ip-api, from the lookup a page makes", () => {
	finds([
		{
			name: "ip-api",
			page: { resources: ["https://pro.ip-api.com/json?key=abc123"] },
		},
		{ name: "ip-api", page: { resources: ["http://ip-api.com/json/"] } },
	]);
});

test("ip-api is not found from its own site", () => {
	const found = names(
		detect(
			page({ resources: ["https://ip-api.com/docs/api:json"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("ip-api"), found.join(", "));
});
