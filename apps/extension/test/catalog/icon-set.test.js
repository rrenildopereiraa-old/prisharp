import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { names, page, scripts } from "../helpers.js";

test("icon libraries, from the markup and scripts their packages ship", () => {
	const found = (overrides) => names(detect(page(overrides), technologies));

	assert.deepEqual(found({ dom: { "svg.lucide|": true } }), ["Lucide"]);
	assert.deepEqual(found({ dom: { "svg.tabler-icon|": true } }), [
		"Tabler Icons",
	]);
	assert.deepEqual(
		found({
			dom: {
				"svg[width='15'][height='15'][viewBox='0 0 15 15']|": true,
				"[data-radix-collection-item], [data-radix-popper-content-wrapper], [data-radix-scroll-area-viewport], [id^='radix-']|": true,
			},
		}),
		["Radix UI", "Radix Icons"],
	);
	assert.deepEqual(
		found({
			dom: {
				"svg[width='1.5em'][height='1.5em'][color='currentColor']|": true,
			},
		}),
		["Iconoir"],
	);
	assert.deepEqual(
		found({
			script: scripts(
				'const o=r({color:"currentColor",size:"1em",weight:"regular",mirrored:!1});',
			),
		}),
		["Phosphor Icons"],
	);
	assert.deepEqual(
		found({
			script: scripts(
				'({color:e="currentColor",size:t=24,secondaryColor:n,disableSecondaryOpacity:r=!1})',
			),
		}),
		["Hugeicons"],
	);
	// a 256 grid at 1em alone is only half the evidence for Phosphor
	assert.deepEqual(
		found({ dom: { "svg[viewBox='0 0 256 256'][width='1em']|": true } }),
		[],
	);
});

test("Font Awesome reads its version from the stylesheet banner", () => {
	const css =
		"/*!\n * Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com";
	assert.deepEqual(names(detect(page({ css }), technologies)), [
		"Font Awesome 6.7.2",
	]);
});

test("a 15px icon is Radix Icons only beside Radix UI", () => {
	const icon = { "svg[width='15'][height='15'][viewBox='0 0 15 15']|": true };
	assert.deepEqual(names(detect(page({ dom: icon }), technologies)), []);
});

test("Bootstrap Icons, Remix Icon and Material Icons, from their fonts", () => {
	const found = (overrides) => names(detect(page(overrides), technologies));
	const cases = [
		[
			{
				resources: [
					"https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.2/font/bootstrap-icons.min.css",
				],
			},
			"Bootstrap Icons 1.13.2",
		],
		[
			{
				css: "/*!\n * Bootstrap Icons v1.13.1 (https://icons.getbootstrap.com/)\n */",
			},
			"Bootstrap Icons 1.13.1",
		],
		[
			{
				css: '@font-face{font-display:block;font-family:bootstrap-icons;src:url("fonts/bootstrap-icons.woff2")}',
			},
			"Bootstrap Icons",
		],
		[
			{ css: "/*\n* Remix Icon v4.9.1\n* https://remixicon.com\n*/" },
			"Remix Icon 4.9.1",
		],
		[
			{
				css: "@font-face{font-family:remixicon;src:url(/assets/remixicon-e92dc38b.woff2)}",
			},
			"Remix Icon",
		],
		[
			{
				resources: [
					"https://cdn.jsdelivr.net/npm/remixicon@4.9.1/fonts/remixicon.css",
				],
			},
			"Remix Icon 4.9.1",
		],
		[
			{
				resources: ["https://fonts.googleapis.com/icon?family=Material+Icons"],
			},
			"Material Icons",
		],
		[
			{
				resources: [
					"https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200",
				],
			},
			"Material Icons",
		],
	];
	for (const [overrides, name] of /** @type {[object, string][]} */ (cases))
		assert.ok(
			found(overrides).includes(name),
			`${name} from ${JSON.stringify(overrides)}`,
		);
	// Bootstrap without its icons, a font family that only starts alike, and
	// another Google font
	const plain = found({
		resources: [
			"https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css",
			"https://fonts.googleapis.com/css2?family=Material+Sans",
		],
		css: ".icon{font-family:remixicon-custom}.bi{font-family:bootstrap-icons-local}",
	});
	for (const name of ["Bootstrap Icons", "Remix Icon", "Material Icons"])
		assert.ok(!plain.some((one) => one.startsWith(name)), name);
});
