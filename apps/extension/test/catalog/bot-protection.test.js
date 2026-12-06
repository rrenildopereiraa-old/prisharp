import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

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

test("FingerprintJS from its globals, and reCAPTCHA not from the frame ad tags open", () => {
	const on = (overrides) => names(detect(page(overrides), technologies));
	assert.ok(on({ jsPrefix: ["__fpjs_"] }).includes("FingerprintJS"));
	assert.ok(
		on({
			resources: ["https://www.google.com/recaptcha/api.js?render=explicit"],
		}).includes("reCAPTCHA"),
	);
	const ads = on({
		resources: ["https://www.google.com/recaptcha/api2/aframe"],
	});
	assert.ok(!ads.includes("reCAPTCHA"));
	assert.ok(!ads.includes("FingerprintJS"));
});

// a third batch from the same count of outside hosts
test("ClickCease, from their scripts and calls", () => {
	finds([
		{
			name: "ClickCease",
			page: { resources: ["https://www.clickcease.com/monitor/stat.js"] },
		},
	]);
});

test("ClickCease is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.clickcease.com/pricing/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("ClickCease"), found.join(", "));
});
