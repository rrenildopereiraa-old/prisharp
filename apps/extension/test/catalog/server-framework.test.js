import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { names, page } from "../helpers.js";

test(".NET shows from its runtime, and IIS alone is not enough", () => {
	const found = (overrides) => names(detect(page(overrides), technologies));
	assert.deepEqual(found({ headers: { "x-aspnet-version": "4.0.30319" } }), [
		"ASP.NET 4.0.30319",
	]);
	assert.deepEqual(found({ dom: { "input[name='__VIEWSTATE']|": true } }), [
		"ASP.NET",
	]);
	// IIS sends this header for PHP and static sites too
	assert.deepEqual(found({ headers: { "x-powered-by": "ASP.NET" } }), []);
	assert.deepEqual(
		found({ resources: ["https://example.com/_framework/blazor.web.js"] }),
		["Blazor"],
	);
});

test("Livewire brings Laravel, and LiveView brings Phoenix", () => {
	const found = (overrides) => names(detect(page(overrides), technologies));
	assert.deepEqual(found({ js: { Livewire: true } }).sort(), [
		"Laravel",
		"Livewire",
	]);
	assert.deepEqual(
		found({ dom: { "[data-phx-main], [data-phx-session]|": true } }).sort(),
		["Phoenix", "Phoenix LiveView"],
	);
	// wire: attributes alone are a hint, not proof
	assert.deepEqual(found({ attrPrefix: ["wire:"] }), []);
});

test("look-alikes of platforms and frameworks are not them", () => {
	/** @type {[string, object][]} */
	const cases = [
		// a site that shows images hosted on Squarespace or Wix
		[
			"Squarespace",
			{
				resources: [
					"https://static1.squarespace.com/static/5134/t/6a8c/Thumbnail.png",
				],
			},
		],
		["Wix", { resources: ["https://static.wixstatic.com/media/bb826b.jpg"] }],
		// Backdrop, a Drupal fork, keeps Drupal's name for old modules
		[
			"Drupal",
			{ js: { "Drupal.behaviors": true, "Backdrop.behaviors": true } },
		],
		// Phoenix names its CSRF parameter differently
		["Ruby on Rails", { meta: { "csrf-param": "_csrf_token" } }],
		["Express", { headers: { "x-powered-by": "Next.js, Payload" } }],
		// a page that links to its AMP version, or uses one AMP component
		[
			"AMP",
			{
				html: '<link rel="amphtml" href="https://example.com/amp/">',
				resources: ["https://cdn.ampproject.org/v0/amp-carousel-1.0.js"],
			},
		],
		// Cloudflare's challenge page has an element whose id is "angular"
		["AngularJS", { js: { angular: true } }],
		// Angular, its successor
		["AngularJS", { dom: { "[ng-version]|ng-version": "20.1.0" } }],
		// Catalyst, GitHub's library, writes event:controller#method
		["Stimulus", { html: '<button data-action="click:menu#open">' }],
		// a Pages Router page
		["Next.js App Router", { js: { __NEXT_DATA__: true } }],
	];
	for (const [name, evidence] of cases) {
		const found = names(detect(page(evidence), technologies));
		assert.ok(
			!found.some((found) => found.startsWith(name)),
			`${name} not in ${found.join(", ")}`,
		);
	}
});
