import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { names, page } from "../helpers.js";

test("captchas, from the scripts they load", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://challenges.cloudflare.com/turnstile/v0/api.js",
					"https://www.google.com/recaptcha/api.js?render=explicit",
					"https://js.hcaptcha.com/1/api.js",
				],
			}),
			technologies,
		),
	);
	assert.deepEqual(found.sort(), [
		"Cloudflare Turnstile",
		"hCaptcha",
		"reCAPTCHA",
	]);
});

test("hCaptcha's grecaptcha does not claim reCAPTCHA", () => {
	const found = names(
		detect(
			page({
				resources: ["https://js.hcaptcha.com/1/api.js"],
				js: { grecaptcha: true, "hcaptcha.render": true },
				dom: { ".g-recaptcha|": true },
			}),
			technologies,
		),
	);
	assert.deepEqual(found, ["hCaptcha"]);
});
