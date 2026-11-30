import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { names, page } from "../helpers.js";

test("CSS-in-JS libraries, from the style tags they inject", () => {
	const found = (overrides) => names(detect(page(overrides), technologies));
	assert.deepEqual(
		found({
			dom: {
				"style[data-styled-version]|data-styled-version": "6.1.19",
				"style[data-styled]|": true,
			},
		}),
		["styled-components 6.1.19"],
	);
	assert.deepEqual(found({ dom: { "style[data-emotion]|": true } }), [
		"Emotion",
	]);
});

test("StyleX shows from runs of atomic classes, not from one", () => {
	const found = (html) => names(detect(page({ html }), technologies));
	assert.deepEqual(
		found('<div class="x1n2onr6 x1vjfegm x78zum5 xdt5ytf x1iyjqo2">'),
		["StyleX"],
	);
	assert.deepEqual(found('<div class="x1n2onr6 container">'), []);
	assert.deepEqual(found('<div class="xl xs xxl md lg">'), []);
});
