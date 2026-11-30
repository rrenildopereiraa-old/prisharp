import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vite-plus/test";
import { detect, probes } from "../src/detect.js";
import { markdown } from "../src/markdown.js";
import { packages } from "../src/packages.js";
import { categories, technologies } from "../src/technologies.js";
import { README, render } from "../scripts/readme.mjs";
import { CHANGELOG, notes } from "../scripts/notes.mjs";

const page = (overrides = {}) => ({
	url: "https://example.com/",
	js: {},
	jsPrefix: [],
	dom: {},
	domKey: [],
	attrPrefix: [],
	classes: [],
	resources: [],
	meta: {},
	headers: {},
	html: "",
	css: "",
	script: {},
	file: [],
	...overrides,
});

const names = (found) =>
	found.map((tech) => [tech.name, tech.version].filter(Boolean).join(" "));

// what the collector finds when the page loaded these scripts
const scripts = (...texts) => {
	const hits = {};
	for (const { source, flags } of probes(technologies).script) {
		const match = texts
			.map((text) => new RegExp(source, flags).exec(text))
			.find(Boolean);
		if (match) hits[`${source}/${flags}`] = match[1] ?? true;
	}
	return hits;
};

test("every technology is well formed", () => {
	const ids = new Set(technologies.map((tech) => tech.id));
	assert.equal(ids.size, technologies.length, "ids are unique");
	for (const tech of technologies) {
		assert.ok(categories.includes(tech.category), `${tech.id} has a category`);
		assert.ok(new URL(tech.website), `${tech.id} has a website`);
		for (const id of [...(tech.implies ?? []), ...(tech.requires ?? [])]) {
			assert.ok(ids.has(id), `${tech.id} points at ${id}, which exists`);
		}
	}
});

test("probes ask the page only for what signals need", () => {
	const asked = probes(technologies);
	assert.ok(asked.js.includes("next.version"));
	assert.ok(asked.jsPrefix.includes("__sveltekit_"));
	assert.ok(asked.domKey.includes("__reactFiber$"));
	assert.ok(asked.dom.some((probe) => probe.attr === "ng-version"));
});

test("Next.js reads its version and implies React", () => {
	const found = detect(
		page({
			js: { "next.version": "16.4.2", TURBOPACK: true },
			headers: { "x-vercel-id": "gru1::x" },
		}),
		technologies,
		categories,
	);
	assert.deepEqual(names(found), [
		"Next.js 16.4.2",
		"React",
		"Turbopack",
		"Vercel",
	]);
});

test("each finding carries the evidence that matched", () => {
	const found = detect(
		page({
			js: { "next.version": "16.4.2" },
			headers: { "x-vercel-id": "gru1::x" },
		}),
		technologies,
		categories,
	);
	const evidence = (id) => found.find((tech) => tech.id === id).evidence;
	assert.deepEqual(evidence("nextjs"), [
		{
			kind: "Global",
			text: "window.next.version",
			value: "16.4.2",
			where: {
				from: "window",
				before: "window.",
				match: "next.version",
				after: ' = "16.4.2"',
			},
		},
	]);
	assert.deepEqual(evidence("react"), [
		{ kind: "Comes with", text: "Next.js" },
	]);
	assert.deepEqual(evidence("vercel"), [
		{
			kind: "Header",
			text: "x-vercel-id",
			value: "gru1::x",
			where: {
				from: "https://example.com/",
				before: "x-vercel-id: ",
				match: "gru1::x",
				after: "",
			},
		},
	]);
});

test("evidence says where it came from, with the text around it", () => {
	const css = `.a{color:red}\n/*! tailwindcss v4.1.0 | MIT License */`;
	const found = detect(
		page({
			css,
			cssFiles: [
				{ from: "https://example.com/", start: 0, length: 13 },
				{ from: "https://example.com/app.css", start: 14, length: 40 },
			],
			resources: [
				"https://cdn.jsdelivr.net/npm/alpinejs@3.14.1/dist/cdn.min.js",
			],
		}),
		technologies,
	);
	const where = (id) =>
		found.find((tech) => tech.id === id)?.evidence.map((item) => item.where);
	const tailwind = where("tailwindcss")[0];
	assert.equal(tailwind.from, "https://example.com/app.css");
	assert.match(tailwind.match, /tailwindcss/);
	assert.ok(
		`${tailwind.before}${tailwind.match}${tailwind.after}`.includes("/*!"),
	);
	const jsdelivr = where("jsdelivr")[0];
	assert.equal(
		jsdelivr.from,
		"https://cdn.jsdelivr.net/npm/alpinejs@3.14.1/dist/cdn.min.js",
	);
	assert.match(jsdelivr.match, /jsdelivr/);
});

test("evidence on elements carries their count and a way to find them", () => {
	const spot = {
		count: 2,
		elements: ["html > :nth-child(2) > :nth-child(1)"],
		before: "<div ",
		match: 'id="___gatsby"',
		after: ">",
	};
	const found = detect(
		page({
			dom: { "#___gatsby|": true },
			where: { dom: { "#___gatsby|": spot } },
		}),
		technologies,
	);
	const gatsby = found.find((tech) => tech.id === "gatsby");
	const element = gatsby.evidence.find((item) => item.text === "#___gatsby");
	assert.deepEqual(element?.where, spot);
	// a snapshot without places still gives its evidence, without them
	const bare = detect(page({ dom: { "#___gatsby|": true } }), technologies);
	const plain = bare
		.find((tech) => tech.id === "gatsby")
		.evidence.find((item) => item.text === "#___gatsby");
	assert.equal(plain.where, undefined);
});

test("a weak signal alone is not enough", () => {
	const html =
		'<script type="module" crossorigin src="/assets/index-XFbPZZqc.js"></script>';
	assert.deepEqual(names(detect(page({ html }), technologies)), []);

	const script = scripts(
		"(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return",
	);
	assert.deepEqual(names(detect(page({ html, script }), technologies)), [
		"Vite",
		"Rolldown",
	]);
});

test("Tailwind CSS reads its version from the banner", () => {
	const css =
		"/*! tailwindcss v4.3.3 | MIT License | https://tailwindcss.com */";
	assert.deepEqual(names(detect(page({ css }), technologies)), [
		"Tailwind CSS 4.3.3",
	]);
});

test("Yumma CSS shows from its stylesheet or its classes", () => {
	const css = ".ai\\:c{align-items:center}.d\\:f{display:flex}";
	assert.deepEqual(names(detect(page({ css }), technologies)), ["Yumma CSS"]);
	assert.deepEqual(
		names(detect(page({ classes: ["d:f", "jc:sb"] }), technologies)),
		["Yumma CSS"],
	);
	assert.deepEqual(names(detect(page({ classes: ["d:f"] }), technologies)), []);
});

test("versions come from attributes, sets and generators", () => {
	const found = detect(
		page({
			dom: { "[ng-version]|ng-version": "20.1.0" },
			js: { "__svelte.v": "5" },
			meta: { generator: "Astro v6.4.8" },
		}),
		technologies,
		categories,
	);
	assert.deepEqual(names(found), [
		"Astro 6.4.8",
		"Svelte 5",
		"Angular 20.1.0",
		"Vite",
	]);
});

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

test("Yumma CSS shows from its config on a dev server", () => {
	const found = names(
		detect(page({ file: ["/yumma.config.mjs"] }), technologies),
	);
	assert.deepEqual(found, ["Yumma CSS"]);
});

test("Tailwind CSS shows without its banner", () => {
	// as Next.js minifies Tailwind v4, and as Tailwind v3 resets its variables
	const v4 =
		'@layer properties{@supports ((-webkit-hyphens:none)){*{--tw-font-weight:initial;--tw-shadow:0 0 #0000}}}@property --tw-shadow{syntax:"*";inherits:false}';
	const v3 =
		"*,:after,:before{--tw-border-spacing-x:0;--tw-ring-offset-shadow:0 0 #0000}";
	assert.deepEqual(names(detect(page({ css: v4 }), technologies)), [
		"Tailwind CSS",
	]);
	assert.deepEqual(names(detect(page({ css: v3 }), technologies)), [
		"Tailwind CSS",
	]);
});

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

test("the list of fingerprints does not read as what it lists", () => {
	// a page that ships this file, as a site about Prisharp might, is built
	// with none of what it describes
	const source = readFileSync(
		new URL("../src/technologies.js", import.meta.url),
		"utf8",
	);
	assert.deepEqual(
		names(detect(page({ script: scripts(source) }), technologies)),
		[],
	);
});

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

test("small libraries read their version from their global", () => {
	const found = names(
		detect(
			page({
				js: {
					"Alpine.version": "3.14.9",
					"htmx.version": "2.0.4",
					"gsap.version": "3.13.0",
				},
			}),
			technologies,
		),
	);
	assert.deepEqual(found.sort(), [
		"Alpine.js 3.14.9",
		"GSAP 3.13.0",
		"htmx 2.0.4",
	]);
});

test("an attribute alone does not claim Alpine.js or htmx", () => {
	const found = names(
		detect(
			page({ dom: { "[x-data]|": true }, attrPrefix: ["hx-"] }),
			technologies,
		),
	);
	assert.deepEqual(found, []);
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

test("Font Awesome reads its version from the stylesheet banner", () => {
	const css =
		"/*!\n * Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com";
	assert.deepEqual(names(detect(page({ css }), technologies)), [
		"Font Awesome 6.7.2",
	]);
});

test("Google Tag Manager and CloudFront, from what they load and send", () => {
	const found = names(
		detect(
			page({
				resources: ["https://www.googletagmanager.com/gtm.js?id=GTM-ABC123"],
				headers: {
					"x-amz-cf-id": "abc==",
					via: "1.1 abc.cloudfront.net (CloudFront)",
				},
			}),
			technologies,
		),
	);
	assert.deepEqual(found.sort(), [
		"Amazon CloudFront",
		"Amazon Web Services",
		"Google Tag Manager",
	]);
});

test("an Adobe stack: AEM, Launch, React Aria, MobX, core-js and S3", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://account.adobe.com/etc.clientlibs/account/clientlibs/main.js",
					"https://assets.adobedtm.com/abc/launch-123.min.js",
				],
				js: {
					"_satellite.buildInfo.turbineVersion": "29.0.0",
					__mobxGlobals: true,
					"__core-js_shared__.versions.0.version": "3.46.0",
				},
				attrPrefix: ["data-react-aria-"],
				headers: { server: "AmazonS3" },
			}),
			technologies,
		),
	);
	assert.deepEqual(found.sort(), [
		"Adobe Experience Manager",
		"Adobe Launch",
		"Amazon S3",
		"Amazon Web Services",
		"MobX",
		"React",
		"React Aria",
		"core-js 3.46.0",
	]);
});

test("a /content/dam/ path alone does not claim AEM", () => {
	const html = '<img src="/content/dam/photo.jpg">';
	assert.deepEqual(names(detect(page({ html }), technologies)), []);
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

test("a 15px icon is Radix Icons only beside Radix UI", () => {
	const icon = { "svg[width='15'][height='15'][viewBox='0 0 15 15']|": true };
	assert.deepEqual(names(detect(page({ dom: icon }), technologies)), []);
});

test("servers and CDNs, from the headers they send", () => {
	const found = (headers) => names(detect(page({ headers }), technologies));
	assert.deepEqual(found({ server: "nginx/1.27.4" }), ["Nginx 1.27.4"]);
	assert.deepEqual(found({ server: "envoy" }), ["Envoy"]);
	assert.deepEqual(found({ "x-fastly-request-id": "abc" }), ["Fastly"]);
	// a Fastly-style name alone is a hint; with Fastly's Varnish it is proof
	assert.deepEqual(found({ "x-served-by": "cache-lis1490051-LIS" }), []);
	assert.deepEqual(
		found({ "x-served-by": "cache-lis1490051-LIS", via: "1.1 varnish" }),
		["Fastly"],
	);
});

test("ten hosts and servers, from the headers they send", () => {
	const found = (headers) => names(detect(page({ headers }), technologies));
	// headers as dnnsoftware.com, varnish-cache.org, litespeedtech.com,
	// orchardcore.net and a site on Hostinger send them
	assert.deepEqual(found({ server: "awselb/2.0" }), ["Amazon Web Services"]);
	assert.deepEqual(found({ "x-amz-apigw-id": "abc=" }), [
		"Amazon Web Services",
	]);
	assert.deepEqual(
		found({ via: "1.1 varnish (Varnish/6.0)", "x-varnish": "3964200" }),
		["Varnish 6.0"],
	);
	assert.deepEqual(found({ "x-varnish": "32770 3" }), ["Varnish"]);
	assert.deepEqual(found({ server: "LiteSpeed" }), ["LiteSpeed"]);
	assert.deepEqual(found({ server: "LiteSpeed/1.8.3 Open" }), [
		"LiteSpeed 1.8.3",
	]);
	assert.deepEqual(found({ "x-litespeed-cache": "hit" }), ["LiteSpeed"]);
	assert.deepEqual(found({ server: "Microsoft-IIS/10.0" }), ["IIS 10.0"]);
	assert.deepEqual(
		found({ server: "hcdn", "x-hcdn-request-id": "40e2b2bd-phx-edge12" }),
		["Hostinger"],
	);
});

test("look-alike headers claim none of the ten", () => {
	const found = (headers) => names(detect(page({ headers }), technologies));
	// Fastly's Varnish fork sends X-Varnish and a plain varnish Via
	assert.deepEqual(
		found({
			"x-fastly-request-id": "abc",
			"x-varnish": "123 456",
			via: "1.1 varnish",
		}),
		["Fastly"],
	);
	// a load balancer that only borrows the word, a request id any app sends
	assert.deepEqual(found({ server: "my-awselb-proxy" }), []);
	assert.deepEqual(found({ "x-amzn-requestid": "abc" }), []);
	assert.deepEqual(found({ server: "Microsoft-HTTPAPI/2.0" }), []);
	assert.deepEqual(found({ server: "hcdn-proxy" }), []);
	assert.deepEqual(found({ "x-varnish": "cached" }), []);
});

test("GoDaddy, from its site builder's tag and CDN", () => {
	const found = (overrides) => names(detect(page(overrides), technologies));
	assert.deepEqual(
		found({
			meta: {
				generator: "Starfield Technologies; Go Daddy Website Builder 8.0.0000",
			},
		}),
		["GoDaddy"],
	);
	assert.deepEqual(
		found({ resources: ["https://img1.wsimg.com/isteam/ip/abc/logo.png"] }),
		["GoDaddy"],
	);
	// a wsimg path on someone else's host is not GoDaddy's CDN
	assert.deepEqual(
		found({ resources: ["https://img1.wsimg.com.example.com/a.png"] }),
		[],
	);
});

test("library CDNs, from the URLs a page loads its files from", () => {
	const found = (...resources) =>
		names(detect(page({ resources }), technologies));
	assert.deepEqual(
		found(
			"https://cdnjs.cloudflare.com/ajax/libs/fontsource-inter/5.2.8/index.min.css",
		),
		["cdnjs"],
	);
	assert.deepEqual(
		found("https://cdn.jsdelivr.net/npm/marked@15/marked.min.js"),
		["jsDelivr"],
	);
	assert.deepEqual(found("https://unpkg.com/htmx.org@2.0.4"), ["unpkg"]);
	assert.deepEqual(
		found("https://ajax.googleapis.com/ajax/libs/jquery/1.8.2/jquery.min.js"),
		["Google Hosted Libraries"],
	);
	// a CDN's address inside another URL, Google's other APIs on the same
	// host, and hosts that only start with the CDN's name
	assert.deepEqual(
		found(
			"https://example.com/proxy/https://unpkg.com/a.js",
			"https://example.com/?u=https://cdn.jsdelivr.net/npm/a",
			"https://ajax.googleapis.com/maps/api/js",
			"https://unpkg.com.example.com/a.js",
			"https://cdnjs.cloudflare.com.example.com/ajax/libs/a.js",
		),
		[],
	);
});

test("ad, analytics and search services, from what they load", () => {
	const found = names(
		detect(
			page({
				js: {
					"pbjs.version": "v11.22.0",
					"DD_RUM.version": "6.21.0",
					litHtmlVersions: "1.1.2",
				},
				resources: [
					"https://nuxt.com/_vercel/insights/script.js",
					"https://use.typekit.net/abc.css",
					"https://cdn.cookielaw.org/scripttemplates/otSDKStub.js",
				],
				dom: { ".DocSearch-Button, .DocSearch|": true },
			}),
			technologies,
		),
	);
	assert.deepEqual(found.sort(), [
		"Adobe Fonts",
		"Algolia",
		"Algolia DocSearch",
		"Datadog RUM 6.21.0",
		"Lit 1.1.2",
		"OneTrust",
		"Prebid.js 11.22.0",
		"Vercel Analytics",
	]);
});

test("GitHub Pages shows for the sites GitHub hosts, not github.com", () => {
	const headers = { server: "GitHub.com" };
	const found = (url) => names(detect(page({ url, headers }), technologies));
	assert.deepEqual(found("https://yummacss.github.io/docs/"), ["GitHub Pages"]);
	assert.deepEqual(found("https://mantine.dev/"), ["GitHub Pages"]);
	assert.deepEqual(found("https://github.com/"), []);
	assert.deepEqual(found("https://gist.github.com/x"), []);
});

test("a version drops its build metadata", () => {
	const found = names(
		detect(
			page({ dom: { "[ng-version]|ng-version": "22.2.6+sha-2267937" } }),
			technologies,
		),
	);
	assert.deepEqual(found, ["Angular 22.2.6"]);
});

test("a 0.0.0 banner from a build from source is no version", () => {
	const css =
		"/*! tailwindcss v0.0.0 | MIT License | https://tailwindcss.com */";
	assert.deepEqual(names(detect(page({ css }), technologies)), [
		"Tailwind CSS",
	]);
});

test("site generators read their version from the generator tag", () => {
	for (const [generator, expected] of [
		["Eleventy v3.1.2", "Eleventy 3.1.2"],
		["Eleventy (Build Awesome) v4.0.0", "Eleventy 4.0.0"],
		["Jekyll v4.3.4", "Jekyll 4.3.4"],
		["Hexo 7.3.0", "Hexo 7.3.0"],
		["VuePress 2.0.0-rc.24", "VuePress 2.0.0-rc.24"],
		["Rspress v2.1.4", "Rspress 2.1.4"],
	]) {
		const found = names(detect(page({ meta: { generator } }), technologies));
		assert.ok(found.includes(expected), `${expected} in ${found.join(", ")}`);
	}
});

test("Nextra, from its CSS variables", () => {
	const css = ":root{--nextra-navbar-height:64px;--nextra-primary-hue:212deg}";
	assert.ok(names(detect(page({ css }), technologies)).includes("Nextra"));
});

test("Fumadocs, from the theme variables of any version", () => {
	for (const css of [
		":root{--color-fd-background:hsl(0,0%,96%);--color-fd-primary:#000}",
		":root{--fd-nav-height:56px;--fd-layout-width:1400px}",
	]) {
		const found = names(detect(page({ css }), technologies));
		assert.ok(found.includes("Fumadocs"), css);
		assert.ok(found.includes("React"), "Fumadocs implies React");
	}
	const nextra = ":root{--nextra-navbar-height:64px;--feed-width:20rem}";
	assert.ok(
		!names(detect(page({ css: nextra }), technologies)).includes("Fumadocs"),
	);
});

test("search engines, from their cloud, their clients and their scripts", () => {
	const cases = [
		{
			name: "Orama",
			page: {
				resources: [
					"https://collections.orama.com/v1/collections/a283/search?api-key=x",
				],
			},
		},
		{
			name: "Orama",
			page: { dom: { "orama-search-box, orama-chat-box|": true } },
		},
		{
			name: "Orama",
			page: {
				script: scripts(
					'const DEFAULT_READER_URL="https://collections.orama.com";',
				),
			},
		},
		{
			name: "Orama",
			page: {
				script: scripts(
					"MISSING_STEMMER:`As of version 1.0.0 @orama/orama does not ship non English stemmers by default.`",
				),
			},
		},
		{
			name: "Meilisearch",
			page: {
				resources: [
					"https://ms-909f535664f8-173.lon.meilisearch.io/multi-search",
				],
			},
		},
		{
			name: "Meilisearch",
			page: {
				resources: [
					"https://cdn.jsdelivr.net/npm/meilisearch/dist/index.min.js",
				],
			},
		},
		{
			name: "Meilisearch",
			page: {
				resources: [
					"https://cdn.jsdelivr.net/npm/@meilisearch/instant-meilisearch@0.31.5/dist/index.js",
				],
			},
		},
		{
			name: "Meilisearch",
			page: { script: scripts('function m(t,e){let s="X-Meilisearch-Client"') },
		},
		{
			name: "Typesense",
			page: {
				resources: [
					"https://01brzocp328nd4xvp.a1.typesense.net/multi_search?x-typesense-api-key=abc",
				],
			},
		},
		{
			name: "Typesense",
			page: {
				resources: [
					"https://search.example.com/multi_search?x-typesense-api-key=abc",
				],
			},
		},
		{
			name: "Typesense",
			page: { script: scripts('(e["X-TYPESENSE-API-KEY"]=this.apiKey)') },
		},
	];
	for (const { name: expected, page: overrides } of cases) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(found.includes(expected), `${expected} in ${found.join(", ")}`);
	}

	// a link, their own analytics and an image say nothing of the search
	const quiet = names(
		detect(
			page({
				resources: [
					"https://t.meilisearch.com/array/phc_x/config.js",
					"https://website-assets.oramasearch.com/orama-when-dark.svg",
				],
				html: '<a href="https://typesense.org">Typesense</a> <a href="https://orama.com">Orama</a>',
			}),
			technologies,
		),
	);
	for (const name of ["Orama", "Meilisearch", "Typesense"]) {
		assert.ok(!quiet.includes(name), `${name} not in ${quiet.join(", ")}`);
	}
});

test("Typesense's copy of DocSearch is not Algolia's", () => {
	const found = names(
		detect(
			page({
				dom: { ".DocSearch-Button, .DocSearch|": true },
				css: ":root{--docsearch-primary-color:#1035bc}",
				script: scripts('(e["X-TYPESENSE-API-KEY"]=this.apiKey)'),
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Typesense"));
	assert.ok(!found.includes("Algolia DocSearch"));
	assert.ok(!found.includes("Algolia"));
});

test("frameworks, from the data, headers and globals they leave", () => {
	const found = names(
		detect(
			page({
				dom: {
					"[data-page*='component'][data-page*='props'], script[data-page][type='application/json']|": true,
				},
				js: {
					__meteor_runtime_config__: true,
					"Backbone.VERSION": "1.6.1",
					"ko.version": "3.5.3",
				},
				headers: { "powered-by": "Shopify, Oxygen, Hydrogen" },
				html: '<script>throw Error("https://github.com/elm/core/blob/1.0.0/hints/"+n+".md")</script>',
				attrPrefix: ["data-signals", "data-on:"],
			}),
			technologies,
		),
	);
	for (const name of [
		"Inertia.js",
		"Meteor",
		"Hydrogen",
		"Elm",
		"Datastar",
		"Backbone.js 1.6.1",
		"Knockout.js 3.5.3",
	]) {
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("Elm, from the key its virtual DOM sets", () => {
	const found = names(
		detect(page({ domKey: ["elm_event_node_ref"] }), technologies),
	);
	assert.ok(found.includes("Elm"));
});

test("Elm, from the hint link its optimized code builds errors from", () => {
	const found = names(
		detect(
			page({
				script: scripts(
					'function D(n){throw Error("https://github.com/elm/core/blob/1.0.0/hints/"+n+".md")}',
				),
			}),
			technologies,
		),
	);
	assert.deepEqual(found, ["Elm"]);
});

// prisharp.com ships every technology's evidence in its scripts, for the
// docs and the popup drawn on its home page. Quoting a fingerprint is not
// using it: none of that text, in a script or in the page, should show a
// technology.
test("a page that quotes the whole catalog shows none of it", () => {
	const plain = (source) => source.replace(/\\(.)/g, "$1");
	const words = [];
	const add = (value) => {
		if (value instanceof RegExp) words.push(plain(value.source), value.source);
		else if (typeof value === "string") words.push(value);
		else if (Array.isArray(value)) value.forEach(add);
		else if (value && typeof value === "object")
			Object.values(value).forEach(add);
	};
	for (const tech of technologies) {
		words.push(tech.id, tech.name, tech.website, tech.category);
		add(tech.signals);
		add(tech.unless ?? []);
	}
	const text = JSON.stringify(words);
	const found = detect(
		page({ url: "https://prisharp.com/", html: text, script: scripts(text) }),
		technologies,
		categories,
	);
	assert.deepEqual(names(found), []);
});

test("a global named Elm alone is not Elm", () => {
	const found = names(detect(page({ js: { Elm: true } }), technologies));
	assert.ok(!found.includes("Elm"));
});

test("hosts, from the headers they send", () => {
	for (const { headers, name } of [
		{ headers: { via: "1.1 vegur" }, name: "Heroku" },
		{ headers: { via: "2.0 heroku-router" }, name: "Heroku" },
		{ headers: { via: "1.1 spaces-router (616cf2ff3f21)" }, name: "Heroku" },
		{ headers: { "x-deno-trace-id": "0953fe7b" }, name: "Deno Deploy" },
		{ headers: { "x-platform-router": "lwdpat4ar5ou" }, name: "Platform.sh" },
		{ headers: { "x-kinsta-cache": "HIT" }, name: "Kinsta" },
		{ headers: { "x-railway-edge": "ord1" }, name: "Railway" },
	]) {
		const found = names(detect(page({ headers }), technologies));
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("auth services, from what they call", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://acme.com/api/auth/session",
					"https://acme.okta.com/oauth2/v1/authorize",
					"https://cognito-idp.eu-west-1.amazonaws.com/",
					"https://login.microsoftonline.com/common/oauth2/v2.0/authorize",
				],
			}),
			technologies,
		),
	);
	for (const name of [
		"Auth.js",
		"Okta",
		"Amazon Cognito",
		"Microsoft Entra ID",
	]) {
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("Better Auth's session path is not Auth.js", () => {
	const resources = ["https://acme.com/api/auth/get-session"];
	assert.ok(
		!names(detect(page({ resources }), technologies)).includes("Auth.js"),
	);
});

test("AI builders, from what their templates and hosting leave", () => {
	for (const { overrides, name } of [
		{ overrides: { meta: { generator: "v0.app" } }, name: "v0" },
		{ overrides: { meta: { author: "Lovable" } }, name: "Lovable" },
		{
			overrides: {
				meta: { "og:image": "https://lovable.dev/opengraph-image-p98pqg.png" },
			},
			name: "Lovable",
		},
		{ overrides: { url: "https://my-shop.lovable.app/" }, name: "Lovable" },
		{ overrides: { url: "https://my-shop.bolt.host/" }, name: "Bolt" },
		{
			overrides: {
				resources: ["https://replit.com/public/js/replit-dev-banner.js"],
			},
			name: "Replit",
		},
		{
			overrides: {
				resources: ["https://base44.app/api/apps/abc/entities/Task"],
			},
			name: "Base44",
		},
	]) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("a site that only links to an AI builder is not built with it", () => {
	const html =
		'<a href="https://lovable.dev">Lovable</a> <a href="https://v0.app">v0</a>';
	const found = names(detect(page({ html }), technologies));
	assert.ok(!found.includes("Lovable") && !found.includes("v0"));
});

test("libraries, from the globals, classes and banners they leave", () => {
	const found = names(
		detect(
			page({
				js: {
					"jQuery.fn.jquery": "3.7.1",
					"jQuery.ui.version": "1.14.2",
					"jQuery.migrateVersion": "4.0.2",
					"jQuery.fn.slick": true,
					"Modernizr._version": "3.13.1",
					"lazySizes.cfg": true,
					"Popper.createPopper": true,
					"_.VERSION": "1.13.8",
					"moment.version": "2.31.0",
				},
				script: {
					[String.raw`Swiper (\d+\.\d+\.\d+)\s+\*\s+Most modern mobile touch slider/`]:
						"14.4.0",
					[String.raw`\/\*! lazysizes - v(\d+\.\d+\.\d+)/`]: "5.3.2",
					[String.raw`@popperjs\/core v(\d+\.\d+\.\d+)/`]: "2.11.8",
				},
				domKey: ["__k"],
			}),
			technologies,
		),
	);
	for (const name of [
		"jQuery UI 1.14.2",
		"jQuery Migrate 4.0.2",
		"Slick",
		"Swiper 14.4.0",
		"Modernizr 3.13.1",
		"LazySizes 5.3.2",
		"Popper 2.11.8",
		"Underscore.js 1.13.8",
		"Moment.js 2.31.0",
		"Preact",
	]) {
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("Swiper, from the class it adds to a carousel it starts", () => {
	const found = names(
		detect(
			page({
				dom: {
					".swiper-initialized, .swiper-container-initialized|": true,
				},
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Swiper"));
});

test("react-slick's .slick-initialized is neither Slick nor jQuery", () => {
	const found = names(
		detect(
			page({
				classes: ["slick-initialized"],
				html: '<div class="slick-slider slick-initialized">',
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Slick"), found.join(", "));
	assert.ok(!found.includes("jQuery"), found.join(", "));
});

test("Lodash's _.VERSION is not Underscore.js", () => {
	const found = names(
		detect(
			page({
				js: {
					"_.VERSION": "4.17.21",
					"_.runInContext": true,
					"_.flatMapDeep": true,
				},
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Lodash 4.17.21"), found.join(", "));
	assert.ok(!found.some((name) => name.startsWith("Underscore.js")));
});

// GoDaddy's site builder ships a custom Lodash with neither runInContext
// nor flatMapDeep
test("a custom Lodash build is Lodash, not Underscore.js", () => {
	const found = names(
		detect(page({ js: { "_.VERSION": "4.17.5" } }), technologies),
	);
	assert.ok(found.includes("Lodash 4.17.5"), found.join(", "));
	assert.ok(!found.some((name) => name.startsWith("Underscore.js")));
});

// a custom jQuery build lists the modules it leaves out after its version
test("a version ends at the first space", () => {
	const found = names(
		detect(
			page({
				js: {
					"jQuery.fn.jquery":
						"3.6.3 -ajax,-ajax/jsonp,-ajax/load,-effects,-effects/Tween",
				},
			}),
			technologies,
		),
	);
	assert.ok(found.includes("jQuery 3.6.3"), found.join(", "));
});

test("the lazyloaded class alone is not LazySizes", () => {
	const found = names(detect(page({ classes: ["lazyloaded"] }), technologies));
	assert.ok(!found.includes("LazySizes"));
});

test("a key that only starts like Preact's is not Preact", () => {
	const wanted = probes(technologies);
	assert.ok(wanted.domKeyExact.includes("__k"));
	assert.ok(!wanted.domKey.includes("__k"));
});

test("ten more libraries, from the globals and banners they leave", () => {
	const found = names(
		detect(
			page({
				js: {
					"jQuery.fn.jquery": "3.7.1",
					"jQuery.fancybox.version": "3.5.7",
					"lightbox.imageCountLabel": true,
					"jQuery.fn.owlCarousel": true,
					"Isotope.LayoutMode": true,
					"jQuery.fn.select2.defaults": true,
					PhotoSwipeUI_Default: true,
					"AOS.refreshHard": true,
					"Flickity.Cell": true,
					"Hammer.VERSION": "2.0.8",
				},
				script: scripts(
					"/*!\n * Lightbox v2.12.0\n * by Lokesh Dhakar",
					"/**\n * Owl Carousel v2.3.4\n * Copyright 2013-2018 David Deutsch",
					"/*!\n * Isotope PACKAGED v3.0.6\n *",
					"/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2 */",
					"/*! PhotoSwipe - v4.1.3 - 2019-01-08",
					"/*!\n * Flickity PACKAGED v3.0.0\n * Touch, responsive, flickable carousels",
				),
				css: "/*!\n * animate.css - https://animate.style/\n * Version - 4.1.1\n",
			}),
			technologies,
		),
	);
	for (const name of [
		"FancyBox 3.5.7",
		"Lightbox 2.12.0",
		"Owl Carousel 2.3.4",
		"Isotope 3.0.6",
		"Select2 4.1.0",
		"Animate.css 4.1.1",
		"PhotoSwipe 4.1.3",
		"AOS",
		"Flickity 3.0.0",
		"Hammer.js 2.0.8",
	]) {
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("Fancybox 4 onwards and PhotoSwipe 5, without jQuery", () => {
	const found = names(
		detect(
			page({
				js: { "Fancybox.version": "6.1.15" },
				script: scripts(
					"/*!\n  * PhotoSwipe Lightbox 5.4.4 - https://photoswipe.com\n  * (c) 2024",
				),
			}),
			technologies,
		),
	);
	assert.ok(found.includes("FancyBox 6.1.15"));
	assert.ok(found.includes("PhotoSwipe 5.4.4"));
	assert.ok(!found.includes("jQuery"));
});

test("carousels and widgets, from the markup and styles they leave", () => {
	const dom = Object.fromEntries(
		[
			"#lightboxOverlay + #lightbox .lb-outerContainer",
			".owl-carousel.owl-loaded, .owl-wrapper-outer",
			"select.select2-hidden-accessible",
			"a[data-pswp-width], .pswp .pswp__scroll-wrap",
			"[data-aos].aos-init",
			".flickity-enabled",
		].map((selector) => [`${selector}|`, true]),
	);
	const found = names(
		detect(
			page({
				dom,
				classes: ["animate__animated"],
				css: ".fancybox__container{direction:ltr}",
			}),
			technologies,
		),
	);
	for (const name of [
		"FancyBox",
		"Lightbox",
		"Owl Carousel",
		"Select2",
		"PhotoSwipe",
		"AOS",
		"Flickity",
		"Animate.css",
	]) {
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("SelectWoo, WooCommerce's fork of Select2, is not Select2", () => {
	const found = names(
		detect(
			page({
				js: {
					"jQuery.fn.jquery": "3.7.1",
					"jQuery.fn.selectWoo": true,
					"jQuery.fn.select2.defaults": true,
				},
				dom: { "select.select2-hidden-accessible|": true },
				script: scripts("/*!\n * SelectWoo 1.0.11\n"),
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Select2"));
});

test("a stylesheet that only names its animations like Animate.css's is not it", () => {
	const found = names(
		detect(
			page({
				css: ".animated{animation-duration:1s}@keyframes bounce{}",
				classes: ["animated"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Animate.css"));
});

test("platforms and frameworks, from what each writes into its pages", () => {
	const cases = [
		[
			"Wix",
			{
				meta: { generator: "Wix.com Website Builder" },
				jsPrefix: ["webpackJsonp__wix_thunderbolt"],
			},
		],
		["Wix", { headers: { "x-wix-request-id": "1795811754.00186" } }],
		[
			"Squarespace",
			{ html: "<head><!-- This is Squarespace. --><!-- www -->" },
		],
		["Squarespace", { js: { "Static.SQUARESPACE_CONTEXT": true } }],
		[
			"Drupal 10",
			{ meta: { generator: "Drupal 10 (https://www.drupal.org)" } },
		],
		[
			"Drupal 11",
			{ headers: { "x-generator": "Drupal 11 (https://www.drupal.org)" } },
		],
		["Drupal", { js: { drupalSettings: true, "Drupal.behaviors": true } }],
		[
			"Joomla",
			{ meta: { generator: "Joomla! - Open Source Content Management" } },
		],
		["Joomla", { dom: { "script.joomla-script-options|": true } }],
		["Ruby on Rails", { meta: { "csrf-param": "authenticity_token" } }],
		[
			"Ruby on Rails",
			{
				resources: [
					"https://example.com/rails/active_storage/blobs/redirect/eyJf/a.png",
				],
			},
		],
		["Express", { headers: { "x-powered-by": "Express" } }],
		[
			"AMP 2608201643000",
			{
				dom: {
					"html[amp], html[⚡]|": true,
					"html[amp-version]|amp-version": "2608201643000",
				},
			},
		],
		["AMP", { resources: ["https://cdn.ampproject.org/v0.js"] }],
		["AngularJS 1.8.3", { js: { "angular.version.full": "1.8.3" } }],
		[
			"AngularJS",
			{
				dom: { "[ng-app], [data-ng-app]|": true },
				classes: ["ng-scope", "ng-binding"],
			},
		],
		[
			"Stimulus 3.2.1",
			{
				script: scripts(
					"/*\nStimulus 3.2.1\nCopyright © 2023 Basecamp, LLC\n */",
				),
			},
		],
		["Stimulus", { js: { "Stimulus.router": true } }],
		["Stimulus", { dom: { "[data-action*='->'][data-action*='#']|": true } }],
		["Next.js App Router", { js: { __next_f: true } }],
	];
	for (const [name, evidence] of cases) {
		const found = names(detect(page(evidence), technologies));
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("look-alikes of platforms and frameworks are not them", () => {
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

test("video, map and cookie banner services, from what each loads", () => {
	/** @type {[string, object][]} */
	const cases = [
		[
			"YouTube",
			{
				dom: {
					"iframe[src*='youtube.com/embed/'], iframe[src*='youtube-nocookie.com/embed/']|": true,
				},
			},
		],
		[
			"YouTube",
			{ resources: ["https://www.youtube-nocookie.com/embed/bHQqvYy5KYo"] },
		],
		["YouTube", { js: { "YT.Player": true } }],
		[
			"Vimeo",
			{ resources: ["https://player.vimeo.com/video/1051369991?h=7d9a692c1c"] },
		],
		["Vimeo", { js: { "Vimeo.Player": true } }],
		[
			"Vimeo",
			{
				script: scripts(
					"/*! @vimeo/player v2.30.4 | (c) 2026 Vimeo | MIT License | https://github.com/vimeo/player.js */",
				),
			},
		],
		["Video.js 8.10.0", { js: { "videojs.VERSION": "8.10.0" } }],
		[
			"Video.js 8.10.0",
			{
				script: scripts(
					"/**\n * @license\n * Video.js 8.10.0 <http://videojs.com/>\n * Copyright Brightcove, Inc.",
				),
			},
		],
		["Video.js", { classes: ["video-js", "vjs-control-bar"] }],
		["Google Maps 3.67.1d", { js: { "google.maps.version": "3.67.1d" } }],
		[
			"Google Maps",
			{
				resources: [
					"https://maps.googleapis.com/maps/api/js?key=AIza&callback=initMap",
				],
			},
		],
		[
			"Google Maps",
			{ resources: ["https://www.google.com/maps/embed?pb=!1m18!1m12"] },
		],
		[
			"Leaflet 1.9.4",
			{
				script: scripts(
					"/* @preserve\n * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com",
				),
			},
		],
		[
			"Leaflet 1.9.4",
			{
				js: { "L.version": "1.9.4" },
				classes: ["leaflet-container", "leaflet-pane"],
			},
		],
		[
			"Funding Choices",
			{
				resources: [
					"https://fundingchoicesmessages.google.com/i/8095840?ers=3",
				],
			},
		],
		["Funding Choices", { js: { "googlefc.ConsentStatusEnum": true } }],
		[
			"CookieYes",
			{
				resources: [
					"https://cdn-cookieyes.com/client_data/e5ee5d26e0341217ffb7eccd/script.js",
				],
			},
		],
		["CookieYes", { js: { getCkyConsent: true } }],
		[
			"Cookiebot",
			{
				resources: [
					"https://consent.cookiebot.com/uc.js?cbid=c99c74a8-8388-4b1a-85d7-bea3bbed4aca",
				],
			},
		],
		["Cookiebot", { dom: { "#CybotCookiebotDialog|": true } }],
		["iubenda", { resources: ["https://cdn.iubenda.com/cs/iubenda_cs.js"] }],
		["iubenda", { js: { "_iub.csConfiguration": true } }],
		[
			"Didomi",
			{
				resources: [
					"https://sdk.privacy-center.org/7dd8ec4e-746c-455e-a610-99121b4148df/loader.js",
				],
			},
		],
		["Didomi", { js: { "Didomi.getUserStatus": true } }],
	];
	for (const [name, evidence] of cases) {
		const found = names(detect(page(evidence), technologies));
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("look-alikes of video, map and cookie banner services are not them", () => {
	/** @type {[string, object][]} */
	const cases = [
		// a link to a video, and its thumbnail
		[
			"YouTube",
			{
				html: '<a href="https://www.youtube.com/watch?v=bHQqvYy5KYo">',
				resources: ["https://i.ytimg.com/vi/bHQqvYy5KYo/hqdefault.jpg"],
			},
		],
		["Vimeo", { resources: ["https://i.vimeocdn.com/video/1234-d_640"] }],
		// a page that borrows Video.js's class name for its own player
		["Video.js", { classes: ["video-js"] }],
		// a link to a place, which opens Google Maps elsewhere
		[
			"Google Maps",
			{ html: '<a href="https://www.google.com/maps/place/IKEA">' },
		],
		// another library's global named L, and Leaflet's stylesheet alone
		["Leaflet", { js: { "L.version": "1.9.4" } }],
		["Leaflet", { css: ".leaflet-container { overflow: hidden; }" }],
		// the AdSense tag, which sets up the googlefc queue for itself
		[
			"Funding Choices",
			{
				js: { googlefc: true },
				resources: [
					"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js",
				],
			},
		],
		// links to the services' own sites, from a privacy policy
		[
			"iubenda",
			{
				html: '<a href="https://www.iubenda.com/privacy-policy/123" class="iubenda-white">',
			},
		],
		["Cookiebot", { js: { CookieConsent: true } }],
		["CookieYes", { html: '<a href="https://www.cookieyes.com/">' }],
		["Didomi", { resources: ["https://www.didomi.io/logo.svg"] }],
	];
	for (const [name, evidence] of cases) {
		const found = names(detect(page(evidence), technologies));
		assert.ok(
			!found.some((found) => found.startsWith(name)),
			`${name} not in ${found.join(", ")}`,
		);
	}
});

test("analytics and ad tags, from the globals their snippets set and the files they load", () => {
	const cases = [
		{
			name: "Facebook Pixel 2.9.441",
			js: { "fbq.version": "2.9.441" },
			resources: ["https://connect.facebook.net/en_US/fbevents.js"],
		},
		{
			name: "Microsoft Clarity 0.8.80-beta",
			resources: [
				"https://www.clarity.ms/tag/abcdefghij",
				"https://scripts.clarity.ms/0.8.80-beta/clarity.js",
			],
		},
		{
			name: "Yandex Metrica",
			js: { "Ya.Metrika2": true },
			resources: ["https://mc.yandex.ru/metrika/tag.js"],
		},
		{
			name: "Snowplow 4.10.3",
			js: { GlobalSnowplowNamespace: true },
			script: scripts(
				"/*!\n * Web analytics for Snowplow v4.10.3 (http://bit.ly/sp-js)\n */",
			),
		},
		{
			name: "Matomo",
			script: scripts(
				"/*!!\n * Matomo - free/libre analytics platform\n *\n * JavaScript tracking client",
			),
		},
		{ name: "Matomo", js: { "Piwik.getAsyncTrackers": true, _paq: true } },
		{
			name: "TikTok Pixel",
			js: { TiktokAnalyticsObject: "ttq" },
			resources: [
				"https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=C123&lib=ttq",
			],
		},
		{
			name: "Hotjar",
			js: { _hjSettings: true },
			resources: ["https://static.hotjar.com/c/hotjar-1000.js?sv=6"],
		},
		{
			name: "LinkedIn Insight Tag",
			js: { _linkedin_data_partner_ids: "1234567" },
			resources: ["https://snap.licdn.com/li.lms-analytics/insight.min.js"],
		},
		{
			name: "New Relic 1.324.1",
			js: { NREUM: true },
			resources: ["https://js-agent.newrelic.com/nr-spa-1.324.1.min.js"],
		},
		{
			name: "HubSpot Analytics",
			js: { _hsq: true },
			resources: ["https://js.hs-scripts.com/53.js"],
		},
	];
	for (const { name, ...overrides } of cases) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("look-alikes of analytics and ad tags are not them", () => {
	const cases = [
		// Facebook's login and share SDK, not its pixel
		{
			name: "Facebook Pixel",
			resources: ["https://connect.facebook.net/en_US/sdk.js"],
		},
		// VMware's Clarity design system shares the name
		{
			name: "Microsoft Clarity",
			resources: ["https://unpkg.com/@cds/core/global.min.css"],
		},
		// Yandex Maps, not Metrica
		{
			name: "Yandex Metrica",
			resources: ["https://api-maps.yandex.ru/2.1/?lang=en_US"],
		},
		// a site's own global named after the tracker
		{ name: "Snowplow", js: { snowplow: true } },
		// Piwik PRO's tracker fills the same queue
		{ name: "Matomo", js: { _paq: true } },
		// a TikTok video embed
		{ name: "TikTok Pixel", resources: ["https://www.tiktok.com/embed.js"] },
		// a site's own `hj` helper
		{ name: "Hotjar", js: { hj: true } },
		// a LinkedIn profile badge
		{
			name: "LinkedIn Insight Tag",
			resources: ["https://platform.linkedin.com/badges/js/profile.js"],
		},
		{ name: "New Relic", js: { newrelic: true } },
		// HubSpot's forms, which load without its tracking code
		{
			name: "HubSpot Analytics",
			resources: ["https://js.hsforms.net/forms/embed/v2.js"],
		},
	];
	for (const { name, ...overrides } of cases) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(
			!found.some((item) => item.startsWith(name)),
			`${name} not in ${found.join(", ")}`,
		);
	}
});

test("MediaWiki reads its version from the generator", () => {
	const meta = { generator: "MediaWiki 1.46.0-wmf.3" };
	assert.deepEqual(names(detect(page({ meta }), technologies)), [
		"MediaWiki 1.46.0",
	]);
});

test("PayPal, from its SDK", () => {
	const found = names(
		detect(
			page({
				resources: ["https://www.paypal.com/sdk/js?client-id=abc&currency=EUR"],
				js: { "paypal.version": "5.0.475" },
			}),
			technologies,
		),
	);
	assert.deepEqual(found, ["PayPal 5.0.475"]);
});

test("payment providers, from the checkout scripts they load", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://app.lemonsqueezy.com/js/lemon.js",
					"https://cdn.paddle.com/paddle/v2/paddle.js",
					"https://cdn.jsdelivr.net/npm/@polar-sh/checkout@0.1/dist/embed.global.js",
					"https://gumroad.com/js/gumroad.js",
					"https://js.braintreegateway.com/web/3.97.2/js/client.min.js",
					"https://checkoutshopper-live.adyen.com/checkoutshopper/sdk/5.0/adyen.js",
					"https://web.squarecdn.com/v1/square.js",
					"https://js.klarna.com/web-sdk/v1/klarna.js",
				],
			}),
			technologies,
		),
	);
	assert.deepEqual(found.sort(), [
		"Adyen",
		"Braintree",
		"Gumroad",
		"Klarna",
		"Lemon Squeezy",
		"Paddle",
		"Polar",
		"Square",
		"jsDelivr",
	]);
});

test("support, analytics, auth and content services, from what they load", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://client.crisp.chat/l.js",
					"https://widget.intercom.io/widget/abc123",
					"https://cloud.umami.is/script.js",
					"https://acme.eu.auth0.com/oauth/token",
					"https://cdn.sanity.io/images/abc123/production/photo-1200x800.jpg",
				],
			}),
			technologies,
		),
	);
	assert.deepEqual(found.sort(), [
		"Auth0",
		"Crisp",
		"Intercom",
		"Sanity",
		"Umami",
	]);
});

test("self-hosted Umami and Crisp, from their globals", () => {
	const js = { "umami.track": true, CRISP_WEBSITE_ID: "abc" };
	assert.deepEqual(names(detect(page({ js }), technologies)).sort(), [
		"Crisp",
		"Umami",
	]);
});

test("Ghost reads its version from the generator", () => {
	const found = names(
		detect(
			page({
				meta: { generator: "Ghost 6.76" },
				resources: [
					"https://cdn.jsdelivr.net/ghost/portal@~2.72/umd/portal.min.js",
				],
			}),
			technologies,
		),
	);
	assert.deepEqual(found, ["Ghost 6.76", "jsDelivr"]);
});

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

test("OutSystems, from its runtime scripts", () => {
	const resources = [
		"https://app.example.com/MyApp/scripts/OutSystemsReactView.js?abc",
	];
	assert.deepEqual(names(detect(page({ resources }), technologies)), [
		"OutSystems",
	]);
});

// Technologies whose logo neither Simple Icons nor svgl has, and that show
// their first letter until their own SVG is added to icons/tech. The list
// only shrinks: a new technology must ship with its logo.

test("every technology ships a logo", async () => {
	const { icons } = await import("../src/icons.js");
	const missing = technologies
		.filter((tech) => !((tech.icon ?? tech.id) in icons))
		.map((tech) => tech.id);
	assert.deepEqual(missing, []);
});

test("every logo the manifest names is a file", async () => {
	const { icons } = await import("../src/icons.js");
	for (const [name, dark] of Object.entries(icons)) {
		assert.ok(
			readFileSync(new URL(`../icons/tech/${name}.svg`, import.meta.url)),
			name,
		);
		if (dark) {
			assert.ok(
				readFileSync(
					new URL(`../icons/tech/${name}-dark.svg`, import.meta.url),
				),
				`${name}-dark`,
			);
		}
	}
});

test("the README lists every technology, as pnpm readme writes it", () => {
	const readme = readFileSync(README, "utf8");
	assert.equal(readme, render(readme), "run pnpm readme");
});

test("the CHANGELOG has a section for the manifest's version", () => {
	const { version } = JSON.parse(
		readFileSync(new URL("../manifest.json", import.meta.url), "utf8"),
	);
	assert.ok(
		notes(readFileSync(CHANGELOG, "utf8"), version),
		`add ## [${version}] to CHANGELOG.md`,
	);
});

test("the list copies the npm packages found, on one line", () => {
	const found = detect(
		page({
			js: { "next.version": "16.4.6" },
			css: "/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */",
			headers: { server: "Vercel" },
		}),
		technologies,
		categories,
	);
	assert.ok(found.some((tech) => tech.name === "Vercel"));
	const list = packages(found).split(", ");
	assert.ok(list.includes("next"));
	assert.ok(list.includes("react"));
	assert.ok(list.includes("tailwindcss"));
	// a service has no package, and none is listed twice
	assert.ok(!list.some((name) => /vercel/i.test(name)));
	assert.equal(new Set(list).size, list.length);
});

test("the list is empty when nothing found is a package", () => {
	assert.equal(packages([{ name: "Vercel" }, { name: "Stripe" }]), "");
});

test("the list copies as Markdown, in the popup's order, linked, with versions", () => {
	const found = detect(
		page({
			js: { "next.version": "16.4.6" },
			css: "/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */",
		}),
		technologies,
		categories,
	);
	const text = markdown("example.com", found);
	const lines = text.split("\n");
	assert.equal(lines[0], "**example.com** is built with:");
	assert.equal(lines[1], "");
	assert.equal(lines.length, found.length + 2);
	for (const [index, tech] of found.entries()) {
		assert.ok(lines[index + 2].startsWith(`- ${tech.category}: [`));
	}
	assert.ok(
		lines.includes("- App framework: [Next.js](https://nextjs.org) 16.4.6"),
	);
	assert.ok(
		lines.includes(
			"- CSS framework: [Tailwind CSS](https://tailwindcss.com) 4.3.5",
		),
	);
});

test("Markdown leaves out a version it doesn't know and escapes brackets", () => {
	const text = markdown("example.com", [
		{ name: "A [B]", category: "JS library", website: "https://a.dev" },
	]);
	assert.equal(
		text,
		"**example.com** is built with:\n\n- JS library: [A \\[B\\]](https://a.dev)",
	);
});

// Each case is what one real site that uses the technology leaves: the
// global its script sets, or the address it loads from.
const finds = (cases) => {
	for (const { name, version, page: overrides } of cases) {
		const found = detect(page(overrides), technologies).find(
			(tech) => tech.name === name,
		);
		assert.ok(found, `${name} from ${JSON.stringify(overrides)}`);
		if (version) assert.equal(found.version, version, name);
	}
};

test("analytics tools, from their globals and the scripts they load", () => {
	finds([
		{ name: "Mixpanel", page: { js: { "mixpanel.__loaded": true } } },
		{
			name: "Mixpanel",
			version: "2.83.0",
			page: {
				resources: ["https://cdn.mxpnl.com/libs/mixpanel-2.83.0.min.js"],
			},
		},
		{
			name: "Amplitude",
			page: {
				resources: ["https://cdn.amplitude.com/script/e3e918f2.experiment.js"],
			},
		},
		{
			name: "Amplitude",
			page: { resources: ["https://api2.amplitude.com/2/httpapi"] },
		},
		{ name: "Heap", page: { js: { "heap.appid": "1489735350" } } },
		{
			name: "Heap",
			page: {
				resources: [
					"https://cdn.us.heap-api.com/v5/heapjs-static/5.3.19/core/heap.js",
				],
			},
		},
		{ name: "FullStory", page: { js: { _fs_namespace: "FS" } } },
		{
			name: "FullStory",
			page: { resources: ["https://edge.fullstory.com/s/fs.js"] },
		},
		{ name: "Pendo", page: { js: { "pendo.VERSION": "2.351.1_prod-io" } } },
		{
			name: "Pendo",
			page: {
				resources: ["https://cdn.pendo.io/agent/static/50ff22c7/pendo.js"],
			},
		},
		{
			name: "Mouseflow",
			version: "19.23",
			page: { js: { "mouseflow.version": "19.23" } },
		},
		{
			name: "Mouseflow",
			page: { resources: ["https://cdn.mouseflow.com/projects/77126e56.js"] },
		},
		{
			name: "Crazy Egg",
			page: {
				resources: ["https://script.crazyegg.com/pages/scripts/0132/3760.js"],
			},
		},
		{
			name: "Lucky Orange",
			page: {
				resources: [
					"https://tools.luckyorange.com/core/lo.js?site-id=a4e370c0",
				],
			},
		},
		{ name: "LogRocket", page: { js: { _lr_loaded: true } } },
		{
			name: "LogRocket",
			page: { resources: ["https://cdn.lr-ingest.com/LogRocket.min.js"] },
		},
		{ name: "Simple Analytics", page: { js: { sa_loaded: true } } },
		{
			name: "Simple Analytics",
			page: { resources: ["https://scripts.simpleanalyticscdn.com/latest.js"] },
		},
		{ name: "GoatCounter", page: { js: { "goatcounter.count": true } } },
		{
			name: "GoatCounter",
			page: { resources: ["https://gc.zgo.at/count.js"] },
		},
		{ name: "Chartbeat", page: { js: { _sf_async_config: true } } },
		{
			name: "Chartbeat",
			page: { resources: ["https://static.chartbeat.com/js/chartbeat_mab.js"] },
		},
		{ name: "Statcounter", page: { js: { _statcounter: true } } },
		{
			name: "Statcounter",
			page: { resources: ["https://www.statcounter.com/counter/counter.js"] },
		},
		{ name: "Clicky", page: { js: { clicky_site_ids: true } } },
		{
			name: "Clicky",
			page: { resources: ["https://static.getclicky.com/js"] },
		},
		{ name: "Contentsquare", page: { js: { CS_CONF: true } } },
		{
			name: "Contentsquare",
			page: { resources: ["https://t.contentsquare.net/uxa/355d5ac78f8a5.js"] },
		},
		{ name: "RudderStack", page: { js: { RudderStackGlobals: true } } },
		{
			name: "RudderStack",
			page: { resources: ["https://cdn.rudderlabs.com/v3/modern/rsa.min.js"] },
		},
		{
			name: "Parse.ly",
			version: "2.3.0",
			page: { js: { "PARSELY.version": "2.3.0" } },
		},
		{
			name: "Parse.ly",
			page: { resources: ["https://cdn.parsely.com/keys/theverge.com/p.js"] },
		},
	]);
});

test("A/B testing tools, from their snippets", () => {
	finds([
		{
			name: "Optimizely",
			page: { resources: ["https://cdn.optimizely.com/js/26942930964.js"] },
		},
		{ name: "Optimizely", page: { js: { "optimizely.initialized": true } } },
		{ name: "VWO", page: { js: { _vwo_acc_id: "1271785" } } },
		{
			name: "VWO",
			page: {
				resources: ["https://dev.visualwebsiteoptimizer.com/j.php?a=1271785"],
			},
		},
		{
			name: "GrowthBook",
			version: "2.2.0",
			page: { js: { "_growthbook.version": "2.2.0" } },
		},
		{
			name: "GrowthBook",
			page: {
				resources: [
					"https://cdn.jsdelivr.net/npm/@growthbook/growthbook/dist/bundles/auto.min.js",
				],
			},
		},
	]);
	// the images of Optimizely's content platform are not its A/B testing
	const resources = ["https://images3.cmp.optimizely.com/Zz03NDNh"];
	assert.ok(
		!names(detect(page({ resources }), technologies)).includes("Optimizely"),
	);
});

test("monitoring tools, from their agents", () => {
	finds([
		{
			name: "TrackJS",
			version: "3.10.4",
			page: { js: { "TrackJS.version": "3.10.4" } },
		},
		{
			name: "TrackJS",
			page: { resources: ["https://cdn.trackjs.com/agent/v3/latest/t.js"] },
		},
		{ name: "Raygun", page: { js: { rg4js: true } } },
		{
			name: "Raygun",
			page: { resources: ["https://cdn.raygun.io/raygun4js/raygun.min.js"] },
		},
		{ name: "Honeybadger", page: { js: { "Honeybadger.notify": true } } },
		{
			name: "Honeybadger",
			page: {
				resources: ["https://js.honeybadger.io/v6.10/honeybadger.min.js"],
			},
		},
		{ name: "Dynatrace", page: { js: { "dtrum.enable": true } } },
		{
			name: "Dynatrace",
			page: {
				resources: [
					"https://shop.example.com/ruxitagentjs_ICA7NVfqrux_10349261020121938.js",
				],
			},
		},
		{ name: "SpeedCurve", page: { js: { LUX_ae: true } } },
		{
			name: "SpeedCurve",
			page: { resources: ["https://cdn.speedcurve.com/js/lux.js?id=123"] },
		},
		{ name: "Grafana Faro", page: { js: { "faro.api": true } } },
		{
			name: "Grafana Faro",
			page: {
				resources: [
					"https://faro-collector-prod-us-central-0.grafana.net/collect/aba60c55",
				],
			},
		},
		{ name: "OpenReplay", page: { js: { __OPENREPLAY__: true } } },
		{
			name: "OpenReplay",
			page: { resources: ["https://api.openreplay.com/ingest/v1/web/start"] },
		},
		{
			name: "Elastic APM",
			page: { js: { "elasticApm.serviceFactory": true } },
		},
		{
			name: "Elastic APM",
			page: {
				resources: [
					"https://unpkg.com/@elastic/apm-rum@5/dist/bundles/elastic-apm-rum.umd.min.js",
				],
			},
		},
	]);
});

test("support chats, from their widgets", () => {
	finds([
		{ name: "Tawk.to", page: { js: { Tawk_API: true } } },
		{
			name: "Tawk.to",
			page: {
				resources: ["https://embed.tawk.to/521727297ca1334016000005/18nms7gql"],
			},
		},
		{ name: "LiveChat", page: { js: { LiveChatWidget: true } } },
		{
			name: "LiveChat",
			page: { resources: ["https://cdn.livechatinc.com/tracking.js"] },
		},
		{ name: "Tidio", page: { js: { tidioChatApi: true } } },
		{ name: "Tidio", page: { resources: ["https://code.tidio.co/abc123.js"] } },
		{ name: "Olark", page: { js: { "olark.configure": true } } },
		{
			name: "Olark",
			page: { resources: ["https://static.olark.com/jsclient/loader.js"] },
		},
		{ name: "Gorgias", page: { js: { GorgiasChat: true } } },
		{
			name: "Gorgias",
			page: {
				resources: [
					"https://config.gorgias.chat/bundle-loader/01J5V1J9ZV18ZCZZZ6ZCFDGFE5",
				],
			},
		},
		{ name: "Zoho SalesIQ", page: { js: { "$zoho.salesiq": true } } },
		{
			name: "Zoho SalesIQ",
			page: { resources: ["https://salesiq.zohopublic.com/widget?wc=siq71b2"] },
		},
		{ name: "Chatwoot", page: { js: { chatwootSDK: true } } },
		{
			name: "Chatwoot",
			page: { resources: ["https://app.chatwoot.com/packs/js/sdk.js"] },
		},
		{ name: "Smartsupp", page: { js: { "_smartsupp.key": "b52835d3" } } },
		{
			name: "Smartsupp",
			page: { resources: ["https://www.smartsuppchat.com/loader.js?"] },
		},
		{ name: "JivoChat", page: { js: { jivo_api: true } } },
		{
			name: "JivoChat",
			page: { resources: ["https://code.jivosite.com/widget/abc"] },
		},
		{ name: "Featurebase", page: { js: { Featurebase: true } } },
		{
			name: "Featurebase",
			page: { resources: ["https://do.featurebase.app/js/sdk.js"] },
		},
		{ name: "HubSpot Chat", page: { js: { HubSpotConversations: true } } },
		{
			name: "HubSpot Chat",
			page: {
				resources: ["https://js.usemessages.com/conversations-embed.js"],
			},
		},
	]);
});

test("code editors, from the editor they draw and their globals", () => {
	finds([
		{ name: "Monaco Editor", page: { js: { "monaco.editor": true } } },
		{ name: "Monaco Editor", page: { dom: { ".monaco-editor|": true } } },
		{
			name: "CodeMirror",
			version: "5.65.21",
			page: { js: { "CodeMirror.version": "5.65.21" } },
		},
		{ name: "CodeMirror", page: { dom: { ".cm-editor .cm-content|": true } } },
		{
			name: "CodeMirror",
			page: { dom: { ".CodeMirror .CodeMirror-code|": true } },
		},
		{
			name: "Ace",
			version: "1.45.2",
			page: { js: { "ace.version": "1.45.2" } },
		},
		{ name: "Ace", page: { dom: { ".ace_editor|": true } } },
		{
			name: "Sandpack",
			page: {
				resources: [
					"https://2-19-8-sandpack.codesandbox.io/static/js/sandbox.js",
				],
			},
		},
		{
			name: "Sandpack",
			page: {
				resources: ["https://786946de.sandpack-bundler-4bw.pages.dev/index.js"],
			},
		},
		{ name: "Sandpack", page: { dom: { ".sp-wrapper .sp-layout|": true } } },
	]);
});

test("video hosts, from their players and streams", () => {
	finds([
		{ name: "Wistia", page: { js: { "Wistia.api": true } } },
		{
			name: "Wistia",
			page: {
				resources: ["https://fast.wistia.com/embed/medias/i5voqxuarc/swatch"],
			},
		},
		{ name: "Vidyard", page: { js: { "VidyardV4.api": true } } },
		{
			name: "Vidyard",
			page: { resources: ["https://play.vidyard.com/embed/v4.js"] },
		},
		{
			name: "Mux",
			page: {
				resources: [
					"https://stream.mux.com/61zK4LlhV9P00tpGpsH7Fc00T58eR7m63b.m3u8",
				],
			},
		},
		{ name: "Mux", page: { dom: { "mux-player, mux-video|": true } } },
	]);
});

test("shops, help centers, forms, reviews and newsletters", () => {
	finds([
		{
			name: "WooCommerce",
			page: {
				resources: [
					"https://woocommerce.com/wp-content/plugins/woocommerce/assets/css/woocommerce.css",
				],
			},
		},
		{
			name: "Zendesk",
			page: { headers: { "x-zendesk-origin-server": "app-server-8dc6bdcbf" } },
		},
		{ name: "Zendesk", page: { js: { zE: true } } },
		{
			name: "Zendesk",
			page: { resources: ["https://static.zdassets.com/ekr/snippet.js?key=x"] },
		},
		{ name: "Tally", page: { js: { "Tally.openPopup": true } } },
		{
			name: "Tally",
			page: { resources: ["https://tally.so/widgets/embed.js"] },
		},
		{
			name: "Jotform",
			page: { resources: ["https://form.jotform.com/jsform/231234567890"] },
		},
		{ name: "HubSpot Forms", page: { js: { "hbspt.forms": true } } },
		{
			name: "HubSpot Forms",
			page: { resources: ["https://js.hsforms.net/forms/embed/v2.js"] },
		},
		{
			name: "Chili Piper",
			page: {
				resources: [
					"https://yotpo.chilipiper.com/concierge-js/cjs/concierge.js",
				],
			},
		},
		{
			name: "Trustpilot",
			page: { js: { "Trustpilot.loadFromElement": true } },
		},
		{
			name: "Trustpilot",
			page: {
				resources: [
					"https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js",
				],
			},
		},
		{ name: "Yotpo", page: { js: { yotpoWidgetsContainer: true } } },
		{
			name: "Yotpo",
			page: {
				resources: [
					"https://cdn-widgetsrepository.yotpo.com/v1/loader/MdtpPOdz",
				],
			},
		},
		{ name: "Klaviyo", page: { js: { klaviyoModulesObject: true } } },
		{
			name: "Klaviyo",
			page: {
				resources: ["https://static.klaviyo.com/onsite/js/x7dPEm/klaviyo.js"],
			},
		},
		{
			name: "Kit",
			page: { resources: ["https://jamesclear.ck.page/b856e89372/index.js"] },
		},
		{
			name: "Kit",
			page: { resources: ["https://jane.kit.com/3556f19e7f/index.js"] },
		},
		{
			name: "beehiiv",
			page: {
				resources: [
					"https://embeds.beehiiv.com/2437321d-52a5-4086-bceb-1550db1eed6d",
				],
			},
		},
		{ name: "OneSignal", page: { js: { __oneSignalSdkLoadCount: 1 } } },
		{
			name: "OneSignal",
			page: { resources: ["https://cdn.onesignal.com/sdks/OneSignalSDK.js"] },
		},
	]);
	// a WordPress site without the plugin is not a shop
	const resources = ["https://example.com/wp-content/plugins/akismet/a.js"];
	assert.ok(
		!names(detect(page({ resources }), technologies)).includes("WooCommerce"),
	);
});

test("headless CMSs, from the hosts they serve a site's files from", () => {
	finds([
		{
			name: "Contentful",
			page: {
				resources: [
					"https://images.ctfassets.net/spoqsaf9291f/4KBpzIRuWO9Bkoho07RwHW/7e608b80b697431b92ffb144e545cf3c/Ramp.svg",
				],
			},
		},
		{
			name: "Contentful",
			page: {
				resources: [
					"https://videos.ctfassets.net/vh7r69kgcki3/5EsdYH9l0ooKN200kbmqXM/e52a71759ae170e513ac7ebb9509c4c0/BF26_Web_Desktop-Mobile_656x306.mp4",
				],
			},
		},
		{
			name: "Prismic",
			page: {
				resources: [
					"https://images.prismic.io/tedconf/gBRUrERWYSmL4N1f_CopyofTEDMembership_EOY_Banners-Spotlight_01.png?auto=format&fit=max&w=640&q=80",
				],
			},
		},
		{
			name: "Prismic",
			page: {
				resources: [
					"https://static.cdn.prismic.io/prismic.js?repo=tedconf&v=5",
				],
			},
		},
		{
			name: "Storyblok",
			page: {
				resources: [
					"https://a.storyblok.com/f/88751/879x1000/d164affb06/image-1.png/m/330x375/",
				],
			},
		},
		{
			name: "Builder.io",
			page: {
				resources: [
					"https://cdn.builder.io/api/v1/image/assets%2FYJIGb4i01jvw0SRdL5Bt%2F3213fa1d40e442f2a5664ea8cf32b1ac?format=webp&width=720",
				],
			},
		},
		{
			name: "Strapi",
			page: {
				resources: [
					"https://automatic-life-0194aa0342.media.strapiapp.com/contentmanager_b606ef1912.mp4",
				],
			},
		},
		{
			name: "Directus",
			page: {
				resources: [
					"https://marketing.directus.app/assets/84732eaa-2917-4aea-a105-73c5b11939dc",
				],
			},
		},
		{
			name: "DatoCMS",
			page: {
				resources: [
					"https://www.datocms-assets.com/205/1755592435-overnice.png?fit=clamp&h=150&w=350",
				],
			},
		},
		{
			name: "Contentstack",
			page: {
				resources: [
					"https://eu-images.contentstack.com/v3/assets/bltbf870239bc7d9f91/blta69df07df1dbe0af/6b095ade96c6ca751a4f5e99/20261113_Black-Weekend-Sale_onsite_buehne-desktop.png",
				],
			},
		},
		{
			name: "Hygraph",
			page: {
				resources: [
					"https://eu-central-1-shared-euc1-02.graphassets.com/AvHQ3RDvFSousA8iwElOKz/9LbOVOtYTyeeLELmLCc9",
				],
			},
		},
	]);
});

test("a CMS's image behind Next.js's image proxy is still that CMS", () => {
	finds([
		{
			name: "Contentstack",
			page: {
				resources: [
					"https://www.weinfreunde.de/_next/image/?url=https%3A%2F%2Feu-images.contentstack.com%2Fv3%2Fassets%2Fbltbf870239bc7d9f91%2Fblt89e5b3cfb1147105%2F6a61dd0f6948c72b907b16b6%2Fweinfreunde.png&w=1920&q=75",
				],
			},
		},
		{
			name: "Contentful",
			page: {
				resources: [
					"https://example.com/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2Fspoqsaf9291f%2F6gu2Rybt4VdhS2GEEA99PO%2Fda29ed051a3b0821f5dac4868dcb4403%2Flogo.svg&w=256&q=75",
				],
			},
		},
	]);
});

test("a CMS's name in a link or a file name is not that CMS", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://www.contentful.com/developers/docs/",
					"https://prismic.io/docs",
					"https://www.storyblok.com/docs",
					"https://example.com/images/strapiapp.com-logo.png",
					"https://directus.io/docs/assets",
				],
			}),
			technologies,
		),
	);
	for (const name of [
		"Contentful",
		"Prismic",
		"Storyblok",
		"Strapi",
		"Directus",
	]) {
		assert.ok(!found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("shops, from their files and the globals their storefronts set", () => {
	finds([
		{
			name: "BigCommerce",
			page: {
				resources: [
					"https://cdn11.bigcommerce.com/s-n0i50vy/stencil/75ebf0c0-9a35-013f-bc60-7e607fb77676/e/369fc3d0-61ff-0137-5424-0242ac110007/dist/theme-bundle.head_async.js",
				],
			},
		},
		{ name: "BigCommerce", page: { js: { BCData: true } } },
		{
			name: "Magento",
			page: {
				resources: [
					"https://www.liqui-moly.com/static/version1795705500/frontend/limo/base/default/css/dist/styles.min.css",
				],
			},
		},
		{
			name: "Magento",
			page: {
				resources: [
					"https://shop.example/static/frontend/Magento/luma/en_US/Magento_Theme/favicon.ico",
				],
			},
		},
		{ name: "PrestaShop", page: { js: { "prestashop.urls": true } } },
		{
			name: "PrestaShop",
			page: {
				resources: [
					"https://www.lesraffineurs.com/themes/lesraffineurs/assets/cache/theme-d002e6d-97O3SP7QM11649.css",
				],
			},
		},
		{
			name: "Shopware",
			page: {
				resources: [
					"https://www.fleurop.de/bundles/storefront/storefront/shopware/shopware.js?1795706806",
				],
			},
		},
		{
			name: "Shopware",
			page: { js: { salesChannelId: "0189", PluginManager: true } },
		},
		{ name: "Ecwid", page: { js: { "Ecwid.getOwnerId": true } } },
		{
			name: "Ecwid",
			page: {
				resources: [
					"https://app.ecwid.com/script.js?1003&data_platform=startersite_v2",
				],
			},
		},
		{
			name: "Salesforce Commerce Cloud",
			page: {
				resources: [
					"https://www.sharkninja.com/on/demandware.static/Sites-US-SharkNinja-Site/-/en_US/v1795961332842/js/abTastyConsent.js",
				],
			},
		},
	]);
});

test("one of Shopware's globals alone is not Shopware", () => {
	const found = names(
		detect(page({ js: { PluginManager: true } }), technologies),
	);
	assert.ok(!found.includes("Shopware"));
});

test("WordPress plugins, from their folders and what they write", () => {
	finds([
		{
			name: "Elementor",
			version: "4.4.1",
			page: {
				resources: [
					"https://elementor.com/wp-content/plugins/elementor/assets/css/frontend.min.css?ver=4.4.1",
				],
			},
		},
		{ name: "Elementor", page: { dom: { "[data-elementor-type]|": true } } },
		{ name: "Elementor", page: { js: { elementorFrontend: true } } },
		{
			name: "Yoast SEO",
			version: "28.8",
			page: {
				html: "<head><!-- This site is optimized with the Yoast SEO plugin v28.8 - https://yoast.com/product/yoast-seo-wordpress/ --></head>",
			},
		},
		{
			name: "Yoast SEO",
			page: { dom: { "script.yoast-schema-graph|": true } },
		},
		{
			name: "Rank Math",
			page: {
				html: "<head><!-- Search Engine Optimization by Rank Math PRO - https://rankmath.com/ --></head>",
			},
		},
		{
			name: "Rank Math",
			page: {
				dom: { "script.rank-math-schema, script.rank-math-schema-pro|": true },
			},
		},
		{
			name: "All in One SEO",
			version: "5.0.5",
			page: {
				meta: { generator: "All in One SEO Pro (AIOSEO) 5.0.5" },
			},
		},
		{
			name: "All in One SEO",
			version: "5.0.5",
			page: {
				html: "<head><!-- All in One SEO Pro 5.0.5 - aioseo.com --></head>",
			},
		},
		{
			name: "Contact Form 7",
			version: "6.2.6",
			page: {
				resources: [
					"https://contactform7.com/wp-content/plugins/contact-form-7/includes/css/styles.css?ver=6.2.6",
				],
			},
		},
		{
			name: "WP Rocket",
			page: {
				resources: [
					"https://rankmath.com/wp-content/plugins/wp-rocket/assets/js/lazyload/17.8.3/lazyload.min.js",
				],
			},
		},
		{
			name: "WP Rocket",
			page: {
				dom: {
					"script[type='rocketlazyloadscript'], [data-rocket-src], [data-rocket-defer]|": true,
				},
			},
		},
		{
			name: "WP Rocket",
			version: "3.24.2",
			page: { meta: { generator: "WP Rocket 3.24.2" } },
		},
		{
			name: "Jetpack",
			page: {
				resources: [
					"https://contactform7.com/wp-content/plugins/jetpack/_inc/genericons/genericons/genericons.css?ver=3.1",
				],
			},
		},
		{
			name: "WPML",
			version: "5.2.0",
			page: { meta: { generator: "WPML ver:5.2.0 stt:1,4,3,27,28,2;" } },
		},
		{
			name: "Divi",
			version: "4.27.9",
			page: { meta: { generator: "Divi v.4.27.9" } },
		},
		{
			name: "Divi",
			page: {
				resources: [
					"https://www.elegantthemes.com/layouts/wp-content/themes/Divi/includes/builder/frontend-builder/build/bundle.modals.bff6e3e4.css?ver=4.20.2",
				],
			},
		},
		{
			name: "Slider Revolution",
			page: {
				resources: [
					"https://www.sliderrevolution.com/wp-content/cache/min/1/wp-content/plugins/revslider/core/public/js/sr7.js?ver=1795869628",
				],
			},
		},
	]);
});

test("a WordPress plugin implies WordPress", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://example.com/wp-content/plugins/contact-form-7/includes/css/styles.css?ver=6.2.6",
				],
			}),
			technologies,
		),
	);
	assert.ok(found.includes("WordPress"), found.join(", "));
});

test("Jetpack Boost's folder is not Jetpack", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://example.com/wp-content/plugins/jetpack-boost/app/assets/dist/inline-critical-css.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Jetpack"));
});

test("ad tags and pixels, from their loaders and the queues they read", () => {
	finds([
		{
			name: "Taboola",
			page: {
				resources: [
					"https://cdn.taboola.com/libtrc/foxcorp1-foxnews/loader.js",
				],
			},
		},
		{
			name: "Taboola",
			page: {
				resources: ["https://cdn.taboola.com/libtrc/unip/1814224/tfa.js"],
			},
		},
		{
			name: "Criteo",
			page: { resources: ["https://static.criteo.net/js/ld/ld.js"] },
		},
		{
			name: "Criteo",
			page: { resources: ["https://dynamic.criteo.com/js/ld/ld.js?a=8463"] },
		},
		{ name: "Criteo", page: { js: { criteo_q: true } } },
		{
			name: "Microsoft Advertising",
			page: { resources: ["https://bat.bing.com/bat.js"] },
		},
		{ name: "Microsoft Advertising", page: { js: { uetq: true } } },
		{
			name: "Google Ads",
			page: {
				resources: [
					"https://googleads.g.doubleclick.net/pagead/viewthroughconversion/437246511/?random=1795973535195&cv=11",
				],
			},
		},
		{
			name: "Pinterest Tag",
			page: { resources: ["https://s.pinimg.com/ct/core.js"] },
		},
		{ name: "Pinterest Tag", page: { js: { pintrk: true } } },
		{
			name: "Snap Pixel",
			page: { resources: ["https://sc-static.net/scevent.min.js"] },
		},
		{ name: "Snap Pixel", page: { js: { snaptr: true } } },
		{
			name: "Reddit Pixel",
			page: { resources: ["https://www.redditstatic.com/ads/pixel.js"] },
		},
		{
			name: "Permutive",
			page: {
				resources: [
					"https://5d79bce7-5d2b-427e-a6c4-b89b6c7bf048.edge.permutive.app/4cff3edf-5ca9-48ce-a414-44c408710d4f-web.js",
				],
			},
		},
		{
			name: "impact.com",
			page: {
				resources: [
					"https://d.impactradius-event.com/A119822-1eb0-43de-95fe-3053aaab3d711.js",
				],
			},
		},
		{
			name: "Comscore",
			page: {
				resources: ["https://sb.scorecardresearch.com/cs/10476312/beacon.js"],
			},
		},
		{
			name: "Comscore",
			page: {
				resources: [
					"https://sb.scorecardresearch.com/b?c1=2&c2=3005086&c7=https%3A%2F%2Fwww.cbsnews.com%2F",
				],
			},
		},
		{
			name: "Attentive",
			page: { resources: ["https://cdn.attn.tv/casper/dtag.js"] },
		},
		{
			name: "Affirm",
			page: { resources: ["https://cdn1.affirm.com/js/v2/affirm.js"] },
		},
	]);
});

// An ad auction on any site calls these to match its visitors, so a site
// that only runs one doesn't use them.
test("an ad auction's syncs are not the tools they sync with", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://display.bidder.taboola.com/OpenRTB/TaboolaHB/auction?publisher=1853694",
					"https://gum.criteo.com/syncframe?origin=publishertagids&topUrl=www.cbsnews.com",
					"https://ssp-sync.criteo.com/user-sync/redirect?profile=342",
					"https://b1sync.outbrain.com/usersync/gumgum/?puid=u_7fdf8907",
				],
			}),
			technologies,
		),
	);
	for (const name of ["Taboola", "Criteo"]) {
		assert.ok(!found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("a Reddit global alone is not Reddit Pixel", () => {
	const found = names(detect(page({ js: { rdt: true } }), technologies));
	assert.ok(!found.includes("Reddit Pixel"));
});

test("cookie banners, from their scripts and globals", () => {
	finds([
		{
			name: "Sourcepoint",
			page: {
				resources: [
					"https://cdn.privacy-mgmt.com/unified/wrapperMessagingWithoutDetection.js",
				],
			},
		},
		{
			name: "Usercentrics",
			page: { resources: ["https://web.cmp.usercentrics.eu/ui/loader.js"] },
		},
		{ name: "Usercentrics", page: { js: { UC_UI: true } } },
		{
			name: "TrustArc",
			page: {
				resources: ["https://consent.trustarc.com/asset/notice.js/v/3199e04"],
			},
		},
		{ name: "TrustArc", page: { js: { truste: true } } },
		{
			name: "Axeptio",
			page: { resources: ["https://static.axept.io/sdk.js"] },
		},
		{ name: "Axeptio", page: { js: { axeptioSettings: true } } },
		{
			name: "Osano",
			page: {
				resources: [
					"https://cmp.osano.com/2sUBzx7wRdAfu6J2kkS/8e547744-886f-4a9b-a90f-7e96a47aa604/osano.js",
				],
			},
		},
		{ name: "Osano", page: { js: { Osano: true } } },
		{
			name: "CookieFirst",
			page: {
				resources: [
					"https://consent.cookiefirst.com/sites/doofinder.com-0ba064dd-9d44-4b09-ae5a-b8ddc43e9885/consent.js",
				],
			},
		},
		{ name: "CookieFirst", page: { js: { CookieFirst: true } } },
	]);
});

test("site search, maps, image hosts and fonts", () => {
	finds([
		{
			name: "Doofinder",
			page: {
				resources: ["https://cdn.doofinder.com/apps/loader/2.x/loader.min.js"],
			},
		},
		{
			name: "Doofinder",
			page: {
				resources: [
					"https://eu1-config.doofinder.com/2.x/a4a57299-a4e2-4038-8f7a-a7e35c560ad4.js",
				],
			},
		},
		{ name: "Doofinder", page: { js: { doofinderApp: true } } },
		{
			name: "Coveo",
			page: {
				resources: [
					"https://static.cloud.coveo.com/atomic/v2/themes/coveo.css",
				],
			},
		},
		{ name: "Mapbox", page: { dom: { ".mapboxgl-map|": true } } },
		{
			name: "Mapbox",
			page: {
				resources: [
					"https://api.mapbox.com/styles/v1/mapbox/standard?sdk=js-3.23.0",
				],
			},
		},
		{ name: "OpenLayers", page: { dom: { ".ol-viewport|": true } } },
		{
			name: "imgix",
			page: {
				resources: [
					"https://glossier-prod.imgix.net/files/fragrance-duo-01.png?auto=compress,format&cs=srgb&w=360",
				],
			},
		},
		{
			name: "Cloudinary",
			page: {
				resources: [
					"https://res.cloudinary.com/cloudinary-marketing/images/w_96,h_97,c_scale/f_auto,q_auto/v1758572742/icon.png",
				],
			},
		},
		{
			name: "Cloudinary",
			page: {
				resources: [
					"https://cloudinary-marketing-res.cloudinary.com/image/upload/v1780956720/mattel-logo-homepage-slider.svg",
				],
			},
		},
		{
			name: "Bunny Fonts",
			page: {
				resources: [
					"https://fonts.bunny.net/css?family=Rubik:400,700|Courier+Prime",
				],
			},
		},
	]);
});

test("Axeptio's own pictures on imgix are not the site using imgix", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://axeptio.imgix.net/2022/01/64b1005a-e876-41b8-ab0b-5cef6f8a6caf.png",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("imgix"));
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

test("CSS frameworks, from their globals and the variables they write", () => {
	finds([
		{
			name: "UIkit",
			version: "3.25.31",
			page: { js: { "UIkit.version": "3.25.31" } },
		},
		{
			name: "Foundation",
			version: "6.3.1",
			page: { js: { "Foundation.version": "6.3.1" } },
		},
		{
			name: "Pico CSS",
			version: "2.1.1",
			page: {
				css: "/*! Pico CSS ✨ v2.1.1 | MIT License | https://picocss.com */",
			},
		},
		{
			name: "Pico CSS",
			page: { css: ":root{--pico-font-family-emoji:x;--pico-line-height:1.5}" },
		},
		{
			name: "UnoCSS",
			page: { css: '*,:before,:after{--un-rotate:0;--un-content:""}' },
		},
		{ name: "Panda CSS", page: { css: ":root{--made-with-panda:'🐼'}" } },
	]);
});

test("app frameworks and site generators, from what they leave", () => {
	finds([
		{ name: "Flutter", page: { js: { "_flutter.buildConfig": true } } },
		{
			name: "Flutter",
			page: { dom: { "flutter-view, flt-glass-pane|": true } },
		},
		{
			name: "Fresh",
			page: {
				resources: ["https://usefresh.dev/prism.css?__frsh_c=xgy2x0824p5j"],
			},
		},
		{
			name: "Preact",
			page: { dom: { "[data-frsh-key], script#__FRSH_STATE|": true } },
		},
		{
			name: "MkDocs",
			version: "1.6.1",
			page: { meta: { generator: "mkdocs-1.6.1, mkdocs-material-9.8.1" } },
		},
		{
			name: "Material for MkDocs",
			version: "9.8.1",
			page: { meta: { generator: "mkdocs-1.6.1, mkdocs-material-9.8.1" } },
		},
		{
			name: "Sphinx",
			page: {
				resources: [
					"https://docs.python.org/3/_static/documentation_options.js?v=c6788839",
				],
			},
		},
		{
			name: "Docsify",
			version: "5.1.0",
			page: { js: { "Docsify.version": "5.1.0", $docsify: true } },
		},
		{ name: "GitBook", page: { meta: { generator: "GitBook (d51605f)" } } },
		{ name: "Mintlify", page: { meta: { generator: "Mintlify" } } },
		{
			name: "Mintlify",
			page: { headers: { "x-mintlify-client-version": "0.0.4347" } },
		},
		{
			name: "Read the Docs",
			page: { headers: { "x-rtd-domain": "docs.readthedocs.com" } },
		},
	]);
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

test("CDNs and firewalls, from the headers they send", () => {
	for (const { headers, name } of [
		{ headers: { server: "AkamaiGHost" }, name: "Akamai" },
		{ headers: { "x-akamai-transformed": "9 - 0 pmb=mRUM,2" }, name: "Akamai" },
		{ headers: { "x-akamai-request-id": "6b851fc" }, name: "Akamai" },
		{
			headers: {
				"x-cache":
					"TCP_MEM_HIT from a23-52-107-122.deploy.akamaitechnologies.com (AkamaiGHost/22.7.1-d04eda59fc1d0839) (-)",
			},
			name: "Akamai",
		},
		{ headers: { server: "keycdn-engine" }, name: "KeyCDN" },
		{ headers: { server: "BunnyCDN-IL1-941" }, name: "Bunny CDN" },
		{ headers: { "cdn-pullzone": "876725" }, name: "Bunny CDN" },
		{
			headers: { "x-azure-ref": "20261129T200246Z-r1f6b7d6499jwkx5hC1CHIxpsg" },
			name: "Azure Front Door",
		},
		{ headers: { server: "Sucuri/Cloudproxy" }, name: "Sucuri" },
		{ headers: { "x-sucuri-id": "20017" }, name: "Sucuri" },
		{ headers: { "x-cdn": "Imperva" }, name: "Imperva" },
		{ headers: { "x-iinfo": "54-73997743-73997751 2NNN" }, name: "Imperva" },
	]) {
		const found = names(detect(page({ headers }), technologies));
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("sign-in services, from the APIs their SDKs call", () => {
	finds([
		{
			name: "Stytch",
			page: {
				resources: [
					"https://api.stytchb2b.example.com/sdk/v1/projects/bootstrap/public-token-live-58df57a9-a1f5-4066-bc0c-2ff942db684f",
				],
			},
		},
		{
			name: "Stytch",
			page: { resources: ["https://web.stytch.com/sdk/v1/events"] },
		},
		{
			name: "Privy",
			page: {
				resources: [
					"https://auth.privy.io/api/v1/apps/clmv1d6am07asib0fs4ss7w2x",
				],
			},
		},
		{
			name: "SuperTokens",
			page: {
				js: {
					"__supertokensSessionRecipe.getAccessTokenPayloadSecurely": true,
				},
			},
		},
	]);
});

test("payments and subscriptions, from the scripts shops load", () => {
	finds([
		{
			name: "Afterpay",
			page: { resources: ["https://js.afterpay.com/afterpay-1.x.js"] },
		},
		{
			name: "Afterpay",
			version: "1.32.19",
			page: { js: { "Afterpay.version": "1.32.19" } },
		},
		{
			name: "Sezzle",
			page: {
				resources: [
					"https://widget.sezzle.com/v1/javascript/price-widget?uuid=4d8f7ce4",
				],
			},
		},
		{
			name: "Recharge",
			page: {
				resources: [
					"https://static.rechargecdn.com/static/js/recharge.js?shop=example.myshopify.com",
				],
			},
		},
		{
			name: "Chargebee",
			page: { resources: ["https://js.chargebee.com/v2/chargebee.js"] },
		},
	]);
});

test("Marketo's tracker and its forms, each from its own script", () => {
	finds([
		{
			name: "Marketo",
			page: { resources: ["https://munchkin.marketo.net/munchkin.js"] },
		},
		{ name: "Marketo", page: { js: { "Munchkin.init": true } } },
		{
			name: "Marketo Forms",
			page: {
				resources: ["https://pages.example.com/js/forms2/js/forms2.min.js"],
			},
		},
		{ name: "Marketo Forms", page: { js: { "MktoForms2.loadForm": true } } },
	]);
	const tracker = names(
		detect(
			page({ resources: ["https://munchkin.marketo.net/munchkin.js"] }),
			technologies,
		),
	);
	assert.ok(!tracker.includes("Marketo Forms"), tracker.join(", "));
});

test("shop add-ons, from the scripts their apps load", () => {
	finds([
		{
			name: "Northbeam",
			page: { resources: ["https://j.northbeam.io/ota-sp/39e8261d.js"] },
		},
		{
			name: "Intelligems",
			page: {
				resources: ["https://cdn.intelligems.io/esm/78fa3740a8dc/bundle.js"],
			},
		},
		{
			name: "Visually",
			page: {
				resources: ["https://assets.visually.io/v/visually-a.js?cb=0.15.32"],
			},
		},
		{
			name: "Elevar",
			version: "3.40.0",
			page: {
				resources: [
					"https://shopify-gtm-suite.getelevar.com/getelevar/3.40.0/dl-web-pixel.js",
				],
			},
		},
		{ name: "Elevar", page: { js: { ElevarDataLayer: true } } },
		{
			name: "ShopMy",
			page: {
				resources: [
					"https://static.shopmy.us/Affiliates/sms_aff_clicktrack.js?domain=example.com",
				],
			},
		},
		{
			name: "Tolstoy",
			page: { resources: ["https://widget.gotolstoy.com/we/widget.js"] },
		},
		{
			name: "Rebuy",
			page: {
				resources: [
					"https://cdn.rebuyengine.com/onsite/js/rebuy.js?shop=example.myshopify.com",
				],
			},
		},
		{
			name: "Nosto",
			page: {
				resources: [
					"https://connect.nosto.com/script/shopify/market/nosto.js?merchant=shopify-1",
				],
			},
		},
		{
			name: "Wisepops",
			page: { resources: ["https://wisepops.net/h/TuASF3A4xC/loader.js?v=3"] },
		},
		{ name: "Wisepops", page: { js: { WisePopsObject: true } } },
		{
			name: "OptiMonk",
			page: {
				resources: ["https://onsite.optimonk.com/script.js?account=216523"],
			},
		},
		{ name: "OptiMonk", page: { js: { OptiMonkRegistry: true } } },
		{
			name: "Postscript",
			page: { resources: ["https://sdk.postscript.io/sdk.bundle.js?shopId=1"] },
		},
	]);
});

test("review widgets, from their scripts and the globals they set", () => {
	finds([
		{
			name: "Loox",
			page: {
				resources: [
					"https://loox.io/widget/CYUE8vPx6p/loox.1680126205927.js?shop=example.myshopify.com",
				],
			},
		},
		{ name: "Loox", page: { js: { __looxLoaded: true } } },
		{
			name: "Okendo",
			page: {
				resources: [
					"https://cdn-static.okendo.io/reviews-widget-plus/js/okendo-reviews.js",
				],
			},
		},
		{ name: "Okendo", page: { js: { okeWidgetApi: true } } },
		{
			name: "Stamped",
			page: { resources: ["https://cdn1.stamped.io/files/widget.min.js"] },
		},
		{
			name: "Junip",
			page: { resources: ["https://scripts.juniphq.com/v1/junip_shopify.js"] },
		},
		{
			name: "Judge.me",
			page: {
				resources: [
					"https://cdn.shopify.com/extensions/01a21bc6-a839-72ff-b3cd-38fc3404ef42/judgeme-882/assets/loader.js",
				],
			},
		},
		{ name: "Judge.me", page: { js: { jdgmSettings: true } } },
	]);
});

test("the review counts a Shopify theme keeps are not the review apps", () => {
	const found = names(
		detect(
			page({
				js: {
					MetafieldLooxRating: true,
					okendoProductReviewCount: true,
					MetafieldYotpoRating: true,
				},
			}),
			technologies,
		),
	);
	for (const name of ["Loox", "Okendo", "Yotpo"]) {
		assert.ok(!found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("visitor analytics and B2B tags, from the scripts they load", () => {
	finds([
		{
			name: "Segment",
			page: {
				resources: [
					"https://cdn.segment.com/analytics.js/v1/NBBzVMlQO9GFFqU6upGyk4gqf6zV28TH/analytics.min.js",
				],
			},
		},
		{
			name: "Segment",
			page: {
				resources: [
					"https://cdn.segment.com/v1/projects/qbUubtShzPR7jpBCsJDHFRx2LsvwOtx1/settings",
				],
			},
		},
		{
			name: "Quantcast",
			page: { resources: ["https://secure.quantserve.com/quant.js"] },
		},
		{
			name: "Pardot",
			page: { resources: ["https://pi.pardot.com/pd.js"] },
		},
		{ name: "Pardot", page: { js: { piAId: "421422" } } },
		{
			name: "6sense",
			page: {
				resources: [
					"https://j.6sc.co/j/e1a76594-779b-4529-b852-0284e5fe92ab.js",
				],
			},
		},
		{
			name: "Demandbase",
			page: { resources: ["https://tag.demandbase.com/yctzT6hf.min.js"] },
		},
		{
			name: "ZoomInfo",
			page: { resources: ["https://js.zi-scripts.com/zi-tag.js"] },
		},
		{
			name: "Clearbit",
			page: {
				resources: [
					"https://tag.clearbitscripts.com/v1/pk_44f2f0feca41d0f210ba762b7ed91ae7/tags.js",
				],
			},
		},
		{
			name: "Leadfeeder",
			page: {
				resources: ["https://sc.lfeeder.com/lftracker_v1_Xbp1oaEoY9g7EdVj.js"],
			},
		},
		{
			name: "RB2B",
			page: {
				resources: [
					"https://s3-us-west-2.amazonaws.com/b2bjsstore/b/5Z6PVLHY0D6R/reb2b.js.gz",
				],
			},
		},
		{
			name: "Warmly",
			page: {
				resources: [
					"https://opps-widget.getwarmly.com/warmly.js?clientId=15c361f2326fab22f882ca9be9bd9e32",
				],
			},
		},
		{
			name: "Adobe Target",
			version: "2.11.7",
			page: { js: { "adobe.target.VERSION": "2.11.7" } },
		},
		{
			name: "Adobe Target",
			page: {
				resources: [
					"https://twilio.tt.omtrdc.net/rest/v1/delivery?client=twilio&version=2.11.7",
				],
			},
		},
		{
			name: "Akamai mPulse",
			page: {
				resources: [
					"https://s.go-mpulse.net/boomerang/QZZX4-MBWDA-VA3FP-ZCW7N-BZ29K",
				],
			},
		},
		{
			name: "Tealium",
			page: {
				resources: ["https://tags.tiqcdn.com/utag/gusto/main/prod/utag.js"],
			},
		},
		{ name: "Tealium", page: { js: { "utag.cfg.v": "ut4.51.202611231609" } } },
		{
			name: "X Pixel",
			page: { resources: ["https://static.ads-twitter.com/uwt.js"] },
		},
		{
			name: "Outbrain",
			page: { resources: ["https://widgets.outbrain.com/outbrain.js"] },
		},
		{
			name: "G2",
			page: {
				resources: [
					"https://tracking-api.g2.com/attribution_tracking/conversions/1283.js?p=https://www.airtable.com/&e=",
				],
			},
		},
		{
			name: "Capterra",
			page: { resources: ["https://tr.capterra.com/static/wp.js"] },
		},
	]);
});

test("the syncs an ad auction calls are not Outbrain or Quantcast", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://sync.outbrain.com/cookie-sync?p=criteo&uid=k-z5H3ydv2NE2LwlXDNVFPEpEnEdrzimf7CF0M5g",
					"https://b1sync.outbrain.com/usersync/triplelift/?gdpr=0",
					"https://cms.quantserve.com/pixel/p-FyWrHAMskJyru.gif?idmatch=0",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Outbrain"), found.join(", "));
	assert.ok(!found.includes("Quantcast"), found.join(", "));
});

test("video players, chat, scheduling, surveys and messaging", () => {
	finds([
		{
			name: "Brightcove",
			page: {
				resources: [
					"https://players.brightcove.net/6232633676001/bVxoAYQdS_default/index.min.js",
				],
			},
		},
		{
			name: "JW Player",
			version: "8.30.1",
			page: {
				js: {
					"jwplayer.version":
						"8.30.1+commercial_master.549.hls.js@1.4.10.jwplayer@mono",
				},
			},
		},
		{
			name: "Qualified",
			page: {
				resources: [
					"https://js.qualified.com/qualified.js?token=zCnvhQFqeieM7u15",
				],
			},
		},
		{
			name: "Gladly",
			page: {
				resources: [
					"https://cdn.gladly.com/chat-sdk/widget.js?q=1795993004394",
				],
			},
		},
		{
			name: "Calendly",
			page: {
				resources: ["https://assets.calendly.com/assets/external/widget.js"],
			},
		},
		{
			name: "Calendly",
			page: {
				resources: [
					"https://calendly.com/d/cxdh-4sc-qb6/call-with-aspen-admissions?embed_domain=aspenacademy.finalsite.com&embed_type=Inline",
				],
			},
		},
		{
			name: "Formspree",
			page: { dom: { 'form[action^="https://formspree.io/f/"]|': true } },
		},
		{
			name: "Qualtrics",
			page: {
				resources: [
					"https://znbcr1fe9iqohckzz-aetnadigital.siteintercept.qualtrics.com/WRSiteInterceptEngine/?Q_ZID=ZN_bCr1Fe9iQOHCKzz",
				],
			},
		},
		{
			name: "Braze",
			version: "6.2",
			page: {
				resources: ["https://js.appboycdn.com/web-sdk/6.2/braze.min.js"],
			},
		},
		{
			name: "Braze",
			page: { resources: ["https://sdk.iad-05.braze.com/api/v3/data/"] },
		},
	]);
});

test("experience analytics, personalization and tag managers, from their scripts", () => {
	finds([
		{ name: "Adobe Analytics", page: { js: { s_c_il: true } } },
		{
			name: "Adobe Analytics",
			version: "2.23.0",
			page: {
				resources: [
					"https://smetrics.lpl.com/b/ss/lpl-global/1/JS-2.23.0-LGU4/s65610517812447?AQB=1&ndh=1",
				],
			},
		},
		{
			name: "Quantum Metric",
			page: {
				resources: ["https://cdn.quantummetric.com/qscripts/quantum-usbank.js"],
			},
		},
		{ name: "Quantum Metric", page: { js: { QuantumMetricAPI: true } } },
		{
			name: "Decibel",
			page: {
				resources: ["https://cdn.decibelinsight.net/i/13798/517613/di.js"],
			},
		},
		{
			name: "Dynamic Yield",
			page: {
				resources: ["https://cdn.dynamicyield.com/api/8777046/api_dynamic.js"],
			},
		},
		{
			name: "Salesforce Personalization",
			page: {
				resources: [
					"https://cdn.evgnet.com/beacon/b55685555553mvdzw3n3n3o2745303/idexx_prod/scripts/evergage.min.js",
				],
			},
		},
		{
			name: "Ensighten",
			page: {
				resources: ["https://nexus.ensighten.com/uw-jal/g_stage/Bootstrap.js"],
			},
		},
		{
			name: "Ensighten",
			page: { js: { "Bootstrapper.ensightenOptions": true } },
		},
	]);
});

test("shop search, reviews and chat, from the scripts they load", () => {
	finds([
		{
			name: "Klevu",
			page: { resources: ["https://js.klevu.com/core/v2/klevu.js"] },
		},
		{
			name: "Searchanise",
			page: {
				resources: [
					"https://searchanise-ef84.kxcdn.com/widgets/shopify/init.js?a=4C5v9X2D6x&shop=ad-jewelers.myshopify.com",
				],
			},
		},
		{
			name: "Boost Commerce",
			page: {
				resources: [
					"https://cdn.boostcommerce.io/widget-integration/1.74.0/bc-widget-integration.js",
				],
			},
		},
		{
			name: "Boost Commerce",
			page: {
				resources: [
					"https://services.mybcapps.com/bc-sf-filter/search/products?shop=bulbheadstore2.myshopify.com",
				],
			},
		},
		{
			name: "Bazaarvoice",
			page: {
				resources: [
					"https://apps.bazaarvoice.com/deployments/maurices/sfcc_site/production/en_US/bv.js",
				],
			},
		},
		{
			name: "Bazaarvoice",
			page: {
				resources: [
					"https://cdn.shopify.com/proxy/a9ad6b821f009761f140758b00d6a40784495ea7c0702239644ff542622779be/apps.bazaarvoice.com/deployments/orgain/main_site/production/en_US/bv.js",
				],
			},
		},
		{
			name: "PowerReviews",
			version: "4.1",
			page: { resources: ["https://ui.powerreviews.com/stable/4.1/ui.js"] },
		},
		{
			name: "LivePerson",
			page: {
				resources: ["https://lptag.liveperson.net/tag/tag.js?site=41916303"],
			},
		},
		{ name: "LivePerson", page: { js: { "lpTag.site": "41916303" } } },
		{
			name: "Genesys Cloud",
			page: {
				resources: [
					"https://apps.usw2.pure.cloud/genesys-bootstrap/genesys.min.js",
				],
			},
		},
	]);
});

test("product tours and feedback surveys, from the scripts they load", () => {
	finds([
		{
			name: "Appcues",
			page: { resources: ["https://fast.appcues.com/73984.js"] },
		},
		{
			name: "Userpilot",
			version: "1.8.37",
			page: {
				resources: ["https://js.userpilot.io/sdk/version/1.8.37/app.js"],
			},
		},
		{
			name: "Userpilot",
			page: { resources: ["https://js.userpilot.io/sdk/latest.js"] },
		},
		{
			name: "WalkMe",
			page: {
				resources: [
					"https://eu-cdn.walkme.com/users/40a2e45a97ea4609bedd5df31a46a24f/walkme_40a2e45a97ea4609bedd5df31a46a24f_https.js",
				],
			},
		},
		{
			name: "Chameleon",
			page: {
				resources: [
					"https://fast.trychameleon.com/messo/S81l30GKEAEg0lVvoPxjgZH2I2VJXaEsGpSwG8N8zmqtJ4-1HFTyk-BsCqJyX7n5fV70OO/messo.min.js",
				],
			},
		},
		{
			name: "Navattic",
			page: {
				resources: [
					"https://js.navattic.com/sdk.js?key=pkey_cm34kfo6g00onrs3b37ac1gyi",
				],
			},
		},
		{
			name: "Storylane",
			page: { resources: ["https://js.storylane.io/js/v1/storylane.js"] },
		},
		{
			name: "Medallia",
			page: {
				resources: [
					"https://resources.digital-cloud-west.medallia.com/wdcwest/280885/onsite/embed.js",
				],
			},
		},
		{
			name: "Usabilla",
			page: { resources: ["https://w.usabilla.com/5f7593a51496.js?lv=1"] },
		},
		{
			name: "Survicate",
			page: {
				resources: [
					"https://survey.survicate.com/workspaces/345b9209909deb5ddc63e14cbed02c7a/web_surveys.js",
				],
			},
		},
	]);
});

test("translation and accessibility widgets, from the scripts they load", () => {
	finds([
		{
			name: "Weglot",
			page: { resources: ["https://cdn.weglot.com/weglot.min.js"] },
		},
		{
			name: "Localize",
			page: { resources: ["https://global.localizecdn.com/localize.js"] },
		},
		{
			name: "Localize",
			page: { resources: ["https://cdn.localizejs.com/localize.js"] },
		},
		{
			name: "GTranslate",
			page: {
				resources: ["https://cdn.gtranslate.net/widgets/latest/dropdown.js"],
			},
		},
		{
			name: "UserWay",
			page: { resources: ["https://cdn.userway.org/widget.js"] },
		},
		{
			name: "accessiBe",
			page: { resources: ["https://acsbapp.com/apps/app/dist/js/app.js"] },
		},
		{
			name: "AudioEye",
			page: { resources: ["https://wsmcdn.audioeye.com/aem.js"] },
		},
		{
			name: "AudioEye",
			page: { resources: ["https://ws.audioeye.com/ae.js"] },
		},
		{
			name: "EqualWeb",
			version: "5.0.10",
			page: {
				resources: ["https://cdn.equalweb.com/core/5.0.10/accessibility.js"],
			},
		},
		{
			name: "EqualWeb",
			version: "4.5.12",
			page: { js: { "interdeal.version": "4.5.12" } },
		},
	]);
});

test("ad tags, audience data and paywalls on publishers' sites", () => {
	const r = (name, url, version) => ({
		name,
		version,
		page: { resources: [url] },
	});
	finds([
		r("Cxense", "https://cdn.cxense.com/cx.cce.js"),
		{ name: "Cxense", page: { js: { "cX.callQueue": true } } },
		r(
			"mParticle",
			"https://jssdkcdns.mparticle.com/js/v2/65ea0b28a73c4c4abd08599774d30799/mparticle.js",
		),
		r(
			"Nielsen",
			"https://cdn-gl.imrworldwide.com/conf/P1EE9F6D5-5EA5-4638-88C3-E1861386E4FE.js",
		),
		{ name: "Nielsen", page: { js: { NOLBUNDLE: true } } },
		r(
			"DoubleVerify",
			"https://pub.doubleverify.com/dvtag/29028254/DV1298722/pub.js",
		),
		r("Integral Ad Science", "https://static.adsafeprotected.com/iasPET.1.js"),
		r(
			"Confiant",
			"https://cdn.confiant-integrations.net/GfBGK_P3Adzw1hvTTkQjebew6Z4/gpt_and_prebid/config.js",
		),
		r(
			"LiveRamp",
			"https://ats-wrapper.privacymanager.io/ats-modules/203e3874-5877-45ec-a8d4-5beaa84bab40/ats.js",
		),
		r(
			"LiveRamp",
			"https://launchpad-wrapper.privacymanager.io/0d9544c1-e3df-40e3-9e69-f6a687c30eeb/launchpad-liveramp.js",
		),
		r("Magnite", "https://micro.rubiconproject.com/prebid/dynamic/10306.js"),
		r("Blockthrough", "https://btloader.com/tag?o=6315858775244800&upapi=true"),
		r("Ad Lightning", "https://tagan.adlightning.com/buzzfeed/op.js"),
		r(
			"Raptive",
			"https://ads.adthrive.com/sites/5531445f4f3ba0833a7842a4/ads.min.js?referrer=https%3A%2F%2Fpinchofyum.com%2F",
		),
		r(
			"Mediavine",
			"https://scripts.mediavine.com/tags/kristines-kitchen.js?ver=7.1.5",
		),
		r("Ezoic", "https://www.ezojs.com/ezoic/sa.min.js"),
		r("Freestar", "https://a.pub.network/inquirer-com/pubfig.min.js"),
		r("Piano", "https://cdn.tinypass.com/api/tinypass.min.js"),
		r("Piano", "https://cdn.newsweek.com/api/tinypass.min.js"),
		r(
			"Zephr",
			"https://assets.zephr.com/zephr-browser/1.9.1/zephr-browser.umd.js",
			"1.9.1",
		),
		r("Poool", "https://assets.poool.fr/engage.min.js"),
		r(
			"Ketch",
			"https://cdn.ketchjs.com/ketchtag/stable/v2.12/ketch-sdk.js",
			"2.12",
		),
		r("Wunderkind", "https://tag.bounceexchange.com/2825/i.js"),
		r("Wunderkind", "https://tag.wknd.ai/6764/i.js"),
	]);
});

test("ad auctions alone show none of the tools that bid in them", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://fastlane.rubiconproject.com/a/api/fastlane.json?account_id=11850",
					"https://pbs-cs.openwebmp.com/pbs-iframe?gdpr=",
					"https://ssp.disqus.com/bid/prebid?sid=693",
					"https://pixel.adsafeprotected.com/services/pub?anId=926268",
					"https://api.rlcdn.com/api/identity/envelope?pid=13258",
					"https://exchange.mediavine.com/usersync/push?partner=criteo",
					"https://boards.greenhouse.io/",
				],
			}),
			technologies,
		),
	);
	for (const name of [
		"Magnite",
		"OpenWeb",
		"Disqus",
		"Integral Ad Science",
		"LiveRamp",
		"Mediavine",
		"Greenhouse",
	]) {
		assert.ok(!found.includes(name), name);
	}
});

test("comments, hiring, events, search, monitoring and accessibility", () => {
	const r = (name, url) => ({ name, page: { resources: [url] } });
	finds([
		r("Disqus", "https://thegatewaypundit.disqus.com/embed.js"),
		r("Disqus", "https://scotthyoungblog.disqus.com/count.js"),
		r("giscus", "https://giscus.app/client.js"),
		{ name: "giscus", page: { dom: { "iframe.giscus-frame|": true } } },
		r("utterances", "https://utteranc.es/client.js"),
		r("OpenWeb", "https://launcher.spot.im/spot/sp_f76RE06N"),
		r("Viafoura", "https://cdn.viafoura.net/entry/index.js"),
		r(
			"Coral",
			"https://theverge.coral.coralproject.net/api/story/active.js?siteID=1ba90103",
		),
		r("Greenhouse", "https://job-boards.greenhouse.io/grafanalabs/"),
		r(
			"Greenhouse",
			"https://api.greenhouse.io/v1/boards/scaleai/jobs?content=true",
		),
		r(
			"Greenhouse",
			"https://boards-api.greenhouse.io/v1/boards/hackerrank/departments?render_as=list",
		),
		{
			name: "Greenhouse",
			page: { url: "https://job-boards.greenhouse.io/vtex" },
		},
		r("Lever", "https://api.lever.co/v0/postings/olo?mode=json"),
		r("Lever", "https://jobs.lever.co/mindtickle"),
		{ name: "Lever", page: { url: "https://jobs.lever.co/popsockets" } },
		r("Ashby", "https://jobs.ashbyhq.com/Kustomer/embed"),
		r(
			"Workable",
			"https://apply.workable.com/api/v1/widget/accounts/250461?origin=embed",
		),
		{ name: "Workable", page: { url: "https://apply.workable.com/withings/" } },
		r(
			"SmartRecruiters",
			"https://www.smartrecruiters.com/job-api/public/search/widgets/PaperCutSoftware/postings?offset=0",
		),
		r(
			"Teamtailor",
			"https://assets-aws.teamtailor-cdn.com/assets/careersite-6e75a45a.js",
		),
		r("Eventbrite", "https://www.eventbrite.com/static/widgets/eb_widgets.js"),
		r("Unbxd", "https://d21gpk1vhmjuf5.cloudfront.net/unbxdAnalytics.js"),
		{ name: "Unbxd", page: { js: { UnbxdSiteName: true } } },
		{ name: "AppDynamics", page: { js: { "adrum-config.appKey": true } } },
		{
			name: "AppDynamics",
			version: "23.10.0",
			page: {
				resources: ["https://cdn.appdynamics.com/adrum/adrum-23.10.0.4353.js"],
			},
		},
		{ name: "Recite Me", page: { js: { _createReciteButton: true } } },
	]);
});

// Services, hosts and CDNs aren't installed from npm, so they name no package.
const NO_PACKAGE = [
	"Website builder",
	"WordPress plugin",
	"AI builder",
	"Hosting platform",
	"CDN",
	"Web server",
	"Font service",
	"Payments",
	"Analytics",
	"A/B testing",
	"Monitoring",
	"Ads & tags",
	"Paywall",
	"Bot protection",
	"Cookie consent",
	"Customer support",
	"Comments",
	"Product tours",
	"Forms & scheduling",
	"Hiring",
	"Reviews",
	"Email & push",
	"Translation",
	"Accessibility",
];

test("names an npm package only for what is one, as npm spells it", () => {
	const packages = technologies.filter((tech) => tech.npm);
	assert.ok(packages.length > 100);
	for (const tech of packages) {
		assert.ok(!NO_PACKAGE.includes(tech.category), tech.name);
		assert.match(tech.npm, /^(@[a-z0-9][\w.-]*\/)?[a-z0-9][\w.-]*$/, tech.name);
	}
	assert.equal(technologies.find((tech) => tech.id === "react").npm, "react");
	assert.equal(
		technologies.find((tech) => tech.id === "vercel").npm,
		undefined,
	);
});

test("a second generator tag is read too: Astro's, then Starlight's", () => {
	const found = names(
		detect(
			page({
				meta: { generator: "Astro v5.16.0" },
				metas: { generator: ["Astro v5.16.0", "Starlight v0.42.7"] },
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Starlight 0.42.7"), found.join(", "));
	assert.ok(
		found.some((name) => name.startsWith("Astro")),
		found.join(", "),
	);
});

test("Fastly and Varnish, from headers that list each cache or carry no version", () => {
	const fastly = names(
		detect(
			page({
				headers: {
					"x-served-by": "cache-chi-klot8100034-CHI, cache-chi-klot8100034-CHI",
					vary: "Accept-Encoding, Fastly-SSL",
				},
			}),
			technologies,
		),
	);
	assert.ok(fastly.includes("Fastly"), fastly.join(", "));
	const varnish = names(
		detect(page({ headers: { via: "1.1 varnish" } }), technologies),
	);
	assert.ok(varnish.includes("Varnish"), varnish.join(", "));
});

test("Google Analytics, from GA4 hits to its newer addresses and through a site's own domain", () => {
	for (const url of [
		"https://www.google-analytics.com/g/s/collect?v=2&_gsid=abc",
		"https://analytics.google.com/g/collect?v=2&tid=G-ABC123",
		"https://collect.example.com/g/collect?v=2&tid=G-QTVTHYLBQS&gtm=45g9",
	]) {
		const found = names(detect(page({ resources: [url] }), technologies));
		assert.ok(found.includes("Google Analytics"), url);
	}
});

test("Vercel Analytics bundled into a site's code, from its queue and its mode", () => {
	const found = names(
		detect(page({ js: { va: true, vam: "production" } }), technologies),
	);
	assert.ok(found.includes("Vercel Analytics"), found.join(", "));
	const one = names(detect(page({ js: { va: true } }), technologies));
	assert.ok(!one.includes("Vercel Analytics"), "a global named va alone");
});

test("Bootstrap's stylesheet by name, but not a file of the site's own called bootstrap.js", () => {
	const found = names(
		detect(
			page({
				resources: ["https://example.com/assets/styles/bootstrap.min.css"],
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Bootstrap"), found.join(", "));
	for (const url of [
		"https://clerk.example.com/npm/@clerk/clerk-js@5/dist/bootstrap.js?v=6.48.1",
		"https://example.com/scripts/posthog-bootstrap.js",
	]) {
		assert.ok(
			!names(detect(page({ resources: [url] }), technologies)).includes(
				"Bootstrap",
			),
			url,
		);
	}
});

test("Shopify from a headless store's Storefront API", () => {
	const found = names(
		detect(
			page({
				resources: ["https://store.myshopify.com/api/2026-10/graphql.json"],
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Shopify"), found.join(", "));
});

test("a preconnect address alone shows nothing, and Google Fonts and PostHog show from what they load", () => {
	const bare = names(
		detect(
			page({
				resources: [
					"https://fonts.googleapis.com/",
					"https://us.i.posthog.com/",
				],
			}),
			technologies,
		),
	);
	assert.ok(!bare.includes("Google Fonts"), bare.join(", "));
	assert.ok(!bare.includes("PostHog"), bare.join(", "));
	const found = names(
		detect(
			page({
				css: "@font-face{font-family:EB Garamond;src:url(https://fonts.gstatic.com/s/ebgaramond/v33/a.woff2)}",
				resources: [
					"https://resend.com/relay-qWzP/static/1.438.21/posthog-recorder.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Google Fonts"), found.join(", "));
	assert.ok(found.includes("PostHog"), found.join(", "));
});

test("Fontsource, from the names its packages give font files, and not from other fonts", () => {
	for (const url of [
		"https://www.prisharp.com/assets/instrument-serif-latin-400-normal-DnYpCC2O.woff2",
		"https://www.prisharp.com/assets/geist-mono-latin-wght-normal-XN7g48iV.woff2",
		"https://example.com/files/inter-cyrillic-ext-700-italic.woff",
		"https://cdn.jsdelivr.net/fontsource/fonts/inter@latest/latin-400-normal.woff2",
	]) {
		assert.ok(
			names(detect(page({ resources: [url] }), technologies)).includes(
				"Fontsource",
			),
			url,
		);
	}
	for (const url of [
		"https://example.com/_next/static/media/inter-latin.9a3b1bc220d426ef.woff2",
		"https://example.com/fonts/inter-v12-latin-regular.woff2",
		"https://example.com/fonts/InterVariable.woff2",
		"https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2",
	]) {
		assert.ok(
			!names(detect(page({ resources: [url] }), technologies)).includes(
				"Fontsource",
			),
			url,
		);
	}
});

test("technologies found by the head-to-head, from the traces the sites left", () => {
	const r = (name, url, version) => ({
		name,
		version,
		page: { resources: [url] },
	});
	const js = (name, path, value = true, version) => ({
		name,
		version,
		page: { js: { [path]: value } },
	});
	const header = (name, key, value) => ({
		name,
		page: { headers: { [key]: value } },
	});
	finds([
		r("Instant.page", "https://instant.page/5.2.0", "5.2.0"),
		js("RequireJS", "requirejs.version", "2.3.6", "2.3.6"),
		js("Twemoji", "twemoji.parse"),
		{ name: "Goober", page: { dom: { "style#_goober|": true } } },
		header("Google Cloud", "via", "1.1 google, 1.1 varnish"),
		header("Google Cloud", "x-goog-generation", "1796000238184629"),
		header(
			"WordPress VIP",
			"x-powered-by",
			"WordPress VIP <https://wpvip.com>",
		),
		js("Pusher", "Pusher.VERSION", "8.4.0", "8.4.0"),
		r(
			"Global-e",
			"https://crossborder-integration.global-e.com/resources/js/app?shop=x",
		),
		r("Treasure Data", "https://cdn.treasuredata.com/sdk/4.1/td.min.js"),
		r("Naver Analytics", "https://wcs.naver.net/wcslog.js"),
		js("Statsig", "__STATSIG__"),
		r(
			"AB Tasty",
			"https://try.abtasty.com/7d655db3779c4ddeb8db201448618389.js",
		),
		r("Intellimize", "https://cdn.intellimize.co/snippet/117761985.js"),
		js("Boomerang", "BOOMR.version", "1.815.60", "1.815.60"),
		r("OpenAI Ads", "https://bzrcdn.openai.com/sdk/oaiq.min.js"),
		r("The Trade Desk", "https://js.adsrvr.org/up_loader.1.1.0.js"),
		r(
			"Campaign Manager 360",
			"https://12716976.fls.doubleclick.net/activityi;src=12716976;type=visit",
		),
		r(
			"Campaign Manager 360",
			"https://www.googletagmanager.com/gtag/js?id=DC-12275089&cx=c",
		),
		r("Rakuten Advertising", "https://tag.rmp.rakuten.com/123214.ct.js"),
		r("33Across", "https://cdn-ima.33across.com/ima.js"),
		r(
			"Concert",
			"https://cdn.concert.io/lib/concert-ads/v2-latest/concert_ads.js",
		),
		r(
			"Rokt",
			"https://apps.rokt.com/integrations/referral-tag/referral-tag.js",
		),
		r(
			"Skimlinks",
			"https://s.skimresources.com/js/100099X1555751.skimlinks.js",
		),
		r("FirstPromoter", "https://cdn.firstpromoter.com/fpr.js"),
		r("PartnerStack", "https://snippet.growsumo.com/growsumo.min.js"),
		r("StackAdapt", "https://tags.srv.stackadapt.com/events.js"),
		r("Cloudflare Zaraz", "https://example.com/cdn-cgi/zaraz/s.js?z=abc"),
		r(
			"Firework",
			"https://fireworkapi1.com/embed/v2/embedded_components?path=%2F",
		),
		js("Kasada", "KPSDK"),
		r("HUMAN", "https://client.px-cloud.net/PXz2KODxPc/main.min.js"),
		r(
			"Forter",
			"https://3fdbc400153f.cdn4.forter.com/sn/3fdbc400153f/script.js",
		),
		js("Sift", "_sift"),
		r(
			"Transcend",
			"https://transcend-cdn.com/cm/a36a42ad-3a71-444f-9e8a-b19950129dc6/airgap.js",
		),
		r("Sailthru", "https://ak.sail-horizon.com/spm/spm.v1.min.js"),
	]);
	// Akamai mPulse runs on Boomerang
	const mpulse = names(
		detect(
			page({ resources: ["https://s.go-mpulse.net/boomerang/ABC-123"] }),
			technologies,
		),
	);
	assert.ok(mpulse.includes("Boomerang"), mpulse.join(", "));
});

test("an ad exchange seen only bidding, or a site's own Via, shows none of these", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://direct.adsrvr.org/bid/bidder/condenast",
					"https://lexicon.33across.com/v1/envelope?pid=1&src=pbjs",
					"https://web-banner.ads.aps.amazon-adsystem.com/e/dtb/bid",
				],
				headers: { via: "1.1 varnish" },
			}),
			technologies,
		),
	);
	for (const name of ["The Trade Desk", "33Across", "Google Cloud"]) {
		assert.ok(!found.includes(name), name);
	}
});
