import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("Base UI shows from a trigger at rest or from any chunk", () => {
	const trigger = page({ attrPrefix: ["data-base-ui-"] });
	assert.deepEqual(names(detect(trigger, technologies)), ["Base UI"]);

	const chunk = page({
		script: scripts(
			"var app=1;",
			'var ke=Oe("https://base-ui.com/production-error","Base UI");',
		),
	});
	assert.deepEqual(names(detect(chunk, technologies)), ["Base UI"]);
});

test("component libraries, from the classes and variables they ship", () => {
	const found = (overrides) => names(detect(page(overrides), technologies));
	assert.deepEqual(found({ classes: ["MuiButtonBase-root"] }), [
		"React",
		"MUI",
	]);
	assert.deepEqual(found({ css: ":root{--chakra-colors-gray-100:#f7fafc}" }), [
		"React",
		"Chakra UI",
	]);
	// one generic-looking class is not enough for Chakra
	assert.deepEqual(found({ classes: ["chakra-text"] }), []);
	assert.deepEqual(
		found({ dom: { "html[data-mantine-color-scheme]|": true } }),
		["React", "Mantine"],
	);
});

test("UI kits, from the classes, variables and banners they ship", () => {
	const found = names(
		detect(
			page({
				dom: { "style[data-css-hash]|": true },
				classes: ["ant-btn", "ant-layout", "mat-mdc-button", "cds--btn"],
				attrPrefix: ["data-kb-"],
				js: { initFlowbite: true },
				css: [
					"/*! bulma.io v1.0.4 | MIT License | github.com/jgthms/bulma */",
					"/*! 🌼 daisyUI 5.8.1 - MIT License */ :root{--radius-selector:.5rem}",
					":root{--el-color-primary:#409eff;--mat-sys-primary:#005cbb}",
					".cds--btn{display:flex}",
					":root{--heroui-radius-medium:12px}",
				].join("\n"),
			}),
			technologies,
		),
	);
	for (const name of [
		"Ant Design",
		"Element Plus",
		"Angular Material",
		"Carbon",
		"HeroUI",
		"Kobalte",
		"daisyUI 5.8.1",
		"Flowbite",
		"Bulma 1.0.4",
	]) {
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("HeroUI's button and card slots alone are not shadcn/ui", () => {
	const found = names(
		detect(
			page({
				dom: { "[data-slot='button'], [data-slot='card']|": true },
				css: ".list-box-item__indicator{opacity:0} --tw-shadow:0 0 #0000",
			}),
			technologies,
		),
	);
	assert.ok(found.includes("HeroUI"), found.join(", "));
	assert.ok(!found.includes("shadcn/ui"), found.join(", "));
});

test("shadcn/ui shows from its own slots, or a button slot and its theme", () => {
	const tw = "--tw-shadow:0 0 #0000";
	for (const overrides of [
		{
			dom: {
				"[data-slot='dropdown-menu-trigger'], [data-slot='dialog-content'], [data-slot='sidebar-provider'], [data-slot='navigation-menu']|": true,
			},
			css: tw,
		},
		{
			dom: { "[data-slot='button'], [data-slot='card']|": true },
			css: `${tw} :root{--popover-foreground:oklch(0.1 0 0)}`,
		},
	]) {
		assert.ok(
			names(detect(page(overrides), technologies)).includes("shadcn/ui"),
		);
	}
});

test("one ant- class is not Ant Design", () => {
	const found = names(detect(page({ classes: ["ant-btn"] }), technologies));
	assert.ok(!found.includes("Ant Design"));
});

test("component libraries, from the names and attributes they write", () => {
	const prime = { dom: { ".p-component, [data-pc-name]|": true } };
	finds([
		{ name: "PrimeVue", page: { ...prime, js: { __VUE__: true } } },
		{ name: "PrimeReact", page: { ...prime, domKey: ["__reactFiber$"] } },
		{
			name: "PrimeNG",
			page: {
				...prime,
				dom: { ...prime.dom, "[ng-version]|ng-version": "22.3.0" },
			},
		},
		{ name: "Vuetify", page: { dom: { ".v-application|": true } } },
		{
			name: "Quasar",
			page: { classes: ["q-layout", "q-page-container", "q-btn"] },
		},
		{ name: "Naive UI", page: { dom: { "style[cssr-id^='n-']|": true } } },
		{
			name: "Arco Design",
			page: { classes: ["arco-btn", "arco-select", "arco-icon"] },
		},
		{
			name: "Zag.js",
			page: { dom: { "[data-scope][data-part][dir][id*=':']|": true } },
		},
		{ name: "Reka UI", page: { attrPrefix: ["data-reka-"] } },
		{ name: "Melt UI", page: { attrPrefix: ["data-melt-"] } },
		{
			name: "UI SDK",
			page: {
				script: scripts(
					'var adopted=()=>globalThis[Symbol.for("ui-sdk.styles@1")]??=new WeakMap',
				),
			},
		},
		{ name: "UI SDK", page: { dom: { "[data-ui-sdk-announcer]|": true } } },
		{
			name: "Vaadin",
			version: "25.0.3",
			page: { js: { "Vaadin.registrations.0.version": "25.0.3" } },
		},
	]);
});

test("a Prime library shows only for the framework the page runs", () => {
	const found = names(
		detect(
			page({ dom: { ".p-component, [data-pc-name]|": true } }),
			technologies,
		),
	);
	for (const name of ["PrimeVue", "PrimeReact", "PrimeNG"]) {
		assert.ok(!found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("PrimeReact's parts, named like Zag's, are not Zag.js", () => {
	const found = names(
		detect(
			page({
				dom: { ".p-component, [data-pc-name]|": true },
				domKey: ["__reactFiber$"],
			}),
			technologies,
		),
	);
	assert.ok(found.includes("PrimeReact"), found.join(", "));
	assert.ok(!found.includes("Zag.js"), found.join(", "));
});

test("one q- or arco- class is not Quasar or Arco Design", () => {
	const found = names(
		detect(page({ classes: ["q-btn", "arco-btn"] }), technologies),
	);
	assert.ok(!found.includes("Quasar"));
	assert.ok(!found.includes("Arco Design"));
});

test("shadcn/ui on Solid, from its slots and a theme read past what is set", () => {
	const found = names(
		detect(
			page({
				js: { _$HY: true },
				domKey: ["_$$click"],
				dom: { "[data-slot='button'], [data-slot='card']|": true },
				css: "--tw-shadow:0 0 #0000 .x{color:var(--popover-foreground)}",
			}),
			technologies,
		),
	);
	assert.ok(found.includes("shadcn/ui"), found.join(", "));
	assert.ok(!found.includes("React"), found.join(", "));
});

test("Radix UI from the attributes its code writes, before any part opens", () => {
	const on = (text) =>
		names(detect(page({ script: scripts(text) }), technologies));
	assert.ok(
		on(
			'return a.setAttribute("data-radix-focus-guard",""),a.tabIndex=0',
		).includes("Radix UI"),
	);
	assert.ok(on(",m=`data-radix-collection-item`,h=D(p").includes("Radix UI"));
	// a link to its docs is not its code
	assert.ok(!on('const docs="radix-ui.com/primitives"').includes("Radix UI"));
});

test("Radix UI from the variables its menus set, read by a site's styles", () => {
	finds([
		{
			name: "Radix UI",
			page: {
				css: ".menu{transform-origin:var(--radix-dropdown-menu-content-transform-origin);max-height:var(--radix-dropdown-menu-content-available-height)}",
			},
		},
	]);
	// tw-animate-css names the accordion's height on sites with no Radix
	const found = names(
		detect(
			page({
				css: "@keyframes accordion-down{from{height:0}to{height:var(--radix-accordion-content-height,var(--bits-accordion-content-height,auto))}}",
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Radix UI"), found.join(", "));
});

test("shadcn/ui from its slot names in a site's code", () => {
	finds([
		{
			name: "shadcn/ui",
			page: {
				css: "/*! tailwindcss v4.1.11 | MIT License | https://tailwindcss.com */",
				script: scripts(
					'(0,n.jsx)("div",{ref:s,"data-slot":"alert-description",className:(0,l.cn)("text-sm")})',
				),
			},
		},
	]);
	// HeroUI's slots have names of their own
	const found = names(
		detect(
			page({
				css: "/*! tailwindcss v4.1.11 | MIT License | https://tailwindcss.com */",
				script: scripts('{"data-slot":"description",className:t}'),
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("shadcn/ui"), found.join(", "));
});

test("Preline shows from its global, two older plugins or its bundle", () => {
	const found = (overrides) => names(detect(page(overrides), technologies));
	assert.deepEqual(found({ js: { HSStaticMethods: true } }), ["Preline"]);
	assert.deepEqual(found({ js: { HSDropdown: true, HSCollapse: true } }), [
		"Preline",
	]);
	assert.deepEqual(
		found({
			script: scripts(
				"/*! For license information please see preline.js.LICENSE.txt */(function(){})();",
			),
		}),
		["Preline"],
	);
});

test("one HS* global, or HubSpot's hs- classes, are not Preline", () => {
	const found = (overrides) => names(detect(page(overrides), technologies));
	assert.ok(!found({ js: { HSDropdown: true } }).includes("Preline"));
	assert.ok(
		!found({ classes: ["hs-form", "hs-button", "hs-input"] }).includes(
			"Preline",
		),
	);
});
